import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { InputAddress } from './InputAddress';
import { AddressFormValues, addressSchema } from '../../lib/validators';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCartStore } from '../../store/cart.store';
import { useDiscountStore } from '../../store/discount.store';
import { useCreateOrder } from '../../hooks';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaMapMarkerAlt, FaCreditCard, FaArrowLeft, FaArrowRight, FaShieldAlt, FaLock, FaUpload, FaCheckCircle } from 'react-icons/fa';
import './PayPalStyles.css';
import { formatPrice } from '../../helpers';
import { useCurrencyStore } from '../../store/currency.store';
import { supabase } from '../../supabase/client';

export const FormCheckout = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [deliveryData, setDeliveryData] = useState<AddressFormValues | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'paypal' | 'yape-plin'>('paypal');
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<AddressFormValues>({
    resolver: zodResolver(addressSchema),
  });

  const { mutate: createOrder, isPending } = useCreateOrder();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const isFormValid = Object.keys(errors).length === 0;
  const cleanCart = useCartStore(state => state.cleanCart);
  const cartItems = useCartStore(state => state.items);
  const totalAmount = useCartStore(state => state.totalAmount);
  const { discount } = useDiscountStore();
  const finalAmount = totalAmount - discount;
  const navigate = useNavigate();
  const { currency, rates, baseCurrency } = useCurrencyStore();

  const paypalSupportedCurrencies = ['USD', 'EUR', 'MXN'] as const;
  const paypalCurrency = (paypalSupportedCurrencies as readonly string[]).includes(currency) ? currency : 'USD';
  const rateTarget = rates[paypalCurrency] ?? 1;
  const rateBase = rates[baseCurrency] ?? 1;
  const finalAmountForPayPal = Number((finalAmount * (rateTarget / rateBase)).toFixed(2));

  useEffect(() => {
    document.body.classList.add('paypal-checkout-active');
    return () => {
      document.body.classList.remove('paypal-checkout-active');
    };
  }, []);

  const onSubmitDeliveryData = handleSubmit(data => {
    setDeliveryData(data);
    setCurrentStep(2);
  });

  const onSubmitPayment = async (screenshotUrl?: string) => {
    if (!deliveryData) return;

    const orderInput = {
      address: deliveryData,
      cartItems: cartItems.map(item => ({
        variantId: item.variantId,
        quantity: item.quantity,
        price: item.price,
      })),
      totalAmount,
      paymentScreenshot: screenshotUrl,
    };

    createOrder(orderInput, {
      onSuccess: (order) => {
        if (!order.id) {
          console.error("Error: La orden creada no tiene un ID.");
          return;
        }
        cleanCart();
        navigate(`/checkout/${order.id}/thank-you`);
      },
      onError: (error) => {
        console.error("Error al crear la orden:", error);
        setPaymentError("Error al procesar la orden. Por favor, intenta nuevamente.");
      }
    });
  };

  const handleYapePlinPayment = async () => {
    if (!screenshotFile) {
      setPaymentError("Es obligatorio subir la captura de pantalla del pago.");
      return;
    }

    setIsUploading(true);
    setPaymentError(null);

    try {
      const fileExt = screenshotFile.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
      const filePath = `payments/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('order-evidence')
        .upload(filePath, screenshotFile);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('order-evidence')
        .getPublicUrl(filePath);

      await onSubmitPayment(publicUrl);
    } catch (error: any) {
      console.error("Error uploading screenshot:", error);
      setPaymentError("Error al subir la captura de pantalla. Por favor intenta de nuevo.");
    } finally {
      setIsUploading(false);
    }
  };

  if (isPending) {
    return (
      <div className='flex flex-col gap-6 items-center justify-center min-h-[400px]'>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-2 border-gaming-primary border-t-transparent rounded-full"
        />
        <div className="text-center space-y-2">
          <h3 className="text-xl font-bold tracking-tight">Procesando Compra</h3>
          <p className="text-gray-500 text-sm">Validando transacción segura...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* MINIMALIST STEP INDICATOR */}
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-4">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold border transition-colors ${currentStep === 1 ? 'bg-white text-black border-white' : 'border-white/10 text-gray-400'}`}>1</div>
          <span className={`text-[10px] uppercase tracking-[0.3em] font-bold ${currentStep === 1 ? 'text-white' : 'text-gray-500'}`}>Datos</span>
        </div>
        <div className="flex-1 mx-6 h-[1px] bg-white/5" />
        <div className="flex items-center gap-4">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold border transition-colors ${currentStep === 2 ? 'bg-white text-black border-white' : 'border-white/10 text-gray-400'}`}>2</div>
          <span className={`text-[10px] uppercase tracking-[0.3em] font-bold ${currentStep === 2 ? 'text-white' : 'text-gray-500'}`}>Pago</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {currentStep === 1 ? (
          <motion.form
            key="step1"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className='space-y-10'
            onSubmit={onSubmitDeliveryData}
          >
            <div className='space-y-6'>
              <div className='flex items-center gap-4 opacity-70'>
                <FaMapMarkerAlt className='text-gaming-primary' />
                <h3 className='text-sm font-bold uppercase tracking-[0.2em]'>Dirección de Envío</h3>
              </div>

              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <div className="space-y-1">
                  <InputAddress
                    register={register}
                    errors={errors}
                    name='state'
                    placeholder='Estado / Provincia'
                    className='w-full bg-white/[0.03] border border-white/5 text-white placeholder-gray-600 p-4 rounded-xl focus:border-gaming-primary/50 focus:ring-1 focus:ring-gaming-primary/30 transition-all outline-none text-sm font-medium'
                  />
                </div>

                <div className="space-y-1">
                  <InputAddress
                    register={register}
                    errors={errors}
                    name='city'
                    placeholder='Ciudad'
                    className='w-full bg-white/[0.03] border border-white/5 text-white placeholder-gray-600 p-4 rounded-xl focus:border-gaming-primary/50 focus:ring-1 focus:ring-gaming-primary/30 transition-all outline-none text-sm font-medium'
                  />
                </div>
              </div>

              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <div className="space-y-1">
                  <InputAddress
                    register={register}
                    errors={errors}
                    name='postalcode'
                    placeholder='Código Postal (Opcional)'
                    className='w-full bg-white/[0.03] border border-white/5 text-white placeholder-gray-600 p-4 rounded-xl focus:border-gaming-primary/50 focus:ring-1 focus:ring-gaming-primary/30 transition-all outline-none text-sm font-medium'
                  />
                </div>

                <div className="space-y-1">
                  <select
                    className='w-full bg-[#0a0a0a] border border-white/5 text-white p-4 rounded-xl focus:border-gaming-primary/50 transition-all outline-none text-sm font-medium appearance-none cursor-pointer'
                    {...register('country')}
                  >
                    <option value=''>Seleccionar país</option>
                    {['Ecuador', 'Chile', 'España', 'Honduras', 'USA', 'Guatemala', 'Mexico', 'Peru', 'Argentina', 'Colombia', 'El Salvador'].map(country => (
                      <option key={country} value={country}>{country}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={!isFormValid}
              className="group relative w-full overflow-hidden"
            >
              <div className="absolute inset-0 bg-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              <div className="relative border border-white/20 group-hover:border-white text-white group-hover:text-black py-5 flex items-center justify-center gap-3 font-bold text-xs uppercase tracking-[0.3em] transition-colors duration-300 disabled:opacity-30 disabled:pointer-events-none">
                Continuar al Pago
                <FaArrowRight />
              </div>
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className='space-y-8'
          >
            <div className='p-8 rounded-2xl bg-white/[0.03] border border-white/5 space-y-4'>
              <div className='flex justify-between items-center text-xs uppercase tracking-[0.2em] text-gray-500'>
                <span>Resumen Total</span>
                <span className='w-12 h-[1px] bg-white/5' />
              </div>
              <div className='flex justify-between items-end'>
                <span className='text-gray-400 font-medium text-sm uppercase tracking-wider'>A pagar hoy</span>
                <span className='text-3xl font-black bg-gradient-to-r from-gaming-primary to-yellow-600 bg-clip-text text-transparent'>
                  {formatPrice(finalAmount, currency, rates, baseCurrency)}
                </span>
              </div>
            </div>

            <div className='space-y-6'>
              <div className='flex items-center justify-between opacity-70'>
                <div className='flex items-center gap-4'>
                  <FaCreditCard className='text-gaming-primary' />
                  <h3 className='text-[10px] font-black uppercase tracking-[0.2em] text-gray-100'>Método de Pago Seguro</h3>
                </div>
              </div>

              {/* PAYMENT METHOD SELECTOR */}
              <div className='grid grid-cols-2 gap-4'>
                <button
                  onClick={() => setPaymentMethod('paypal')}
                  className={`p-4 rounded-2xl border transition-all duration-300 flex flex-col items-center gap-3 ${paymentMethod === 'paypal' ? 'bg-white/[0.05] border-gaming-primary shadow-[0_0_20px_rgba(112,244,104,0.1)]' : 'bg-white/[0.01] border-white/5 grayscale opacity-50 hover:grayscale-0 hover:opacity-100'}`}
                >
                  <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className='h-5' />
                  <span className='text-[8px] font-black uppercase tracking-widest'>PayPal / Tarjeta</span>
                </button>
                <button
                  onClick={() => setPaymentMethod('yape-plin')}
                  className={`p-4 rounded-2xl border transition-all duration-300 flex flex-col items-center gap-3 ${paymentMethod === 'yape-plin' ? 'bg-white/[0.05] border-gaming-primary shadow-[0_0_20px_rgba(112,244,104,0.1)]' : 'bg-white/[0.01] border-white/5 grayscale opacity-50 hover:grayscale-0 hover:opacity-100'}`}
                >
                  <div className='flex items-center gap-2'>
                    <img src="/img/checkout/logo-yape.webp" alt="Yape" className='h-10 w-10 object-contain' />
                    <img src="/img/checkout/logo-plin.webp" alt="Plin" className='h-4 w-4 object-contain' />
                  </div>
                  <span className='text-[8px] font-black uppercase tracking-widest'>Yape / Plin</span>
                </button>
              </div>

              {paymentError && (
                <div className='p-4 bg-red-500/10 rounded-xl border border-red-500/20'>
                  <p className='text-red-400 text-[10px] font-bold text-center uppercase tracking-widest'>{paymentError}</p>
                </div>
              )}

              {paymentMethod === 'paypal' ? (
                <div className='p-6 bg-black rounded-2xl border border-white/5 space-y-6'>
                  <div className='paypal-checkout-container'>
                    <PayPalScriptProvider
                      key={`pp-${paypalCurrency}`}
                      options={{
                        clientId: import.meta.env.VITE_PAYPAL_CLIENT_ID || '',
                        currency: paypalCurrency,
                        intent: "capture"
                      }}
                    >
                      <PayPalButtons
                        forceReRender={[finalAmountForPayPal, paypalCurrency]}
                        disabled={isPending || isProcessing}
                        style={{
                          layout: "vertical",
                          color: "gold",
                          shape: "rect",
                          label: "pay",
                          height: 55
                        }}
                        createOrder={(_, actions) => {
                          setIsProcessing(true);
                          setPaymentError(null);

                          if (!actions.order) return Promise.reject(new Error("PayPal error"));

                          return actions.order.create({
                            intent: "CAPTURE",
                            purchase_units: [{
                              amount: {
                                value: finalAmountForPayPal.toFixed(2),
                                currency_code: paypalCurrency,
                              },
                            }],
                          });
                        }}
                        onApprove={(_, actions) => {
                          if (!actions.order) return Promise.reject();
                          return actions.order.capture().then(() => {
                            setIsProcessing(false);
                            onSubmitPayment();
                          });
                        }}
                        onError={() => setIsProcessing(false)}
                        onCancel={() => setIsProcessing(false)}
                      />
                    </PayPalScriptProvider>
                  </div>
                  <div className='flex items-center justify-center gap-6 pt-2 opacity-30'>
                    <FaShieldAlt size={20} title="Secure" />
                    <FaLock size={18} title="Encrypted" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Secure Checkout</span>
                  </div>
                </div>
              ) : (
                <div className='space-y-6'>
                  <div className='p-8 bg-white/[0.02] rounded-[32px] border border-white/5 flex flex-col items-center gap-6 relative overflow-hidden group'>
                    <div className='absolute inset-0 bg-gaming-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-3xl' />

                    <div className='text-center space-y-2 relative z-10'>
                      <p className='text-[10px] font-black text-gaming-primary uppercase tracking-[0.3em]'>Escanea el código QR</p>
                      <h4 className='text-lg font-black text-white uppercase tracking-tight'>Yapear o Plinar</h4>
                    </div>

                    <div className='relative z-10 p-4 bg-white rounded-3xl group-hover:scale-105 transition-transform duration-500 shadow-2xl'>
                      <img src="/img/checkout/QR-Yape-Plin.webp" alt="QR Yape Plin" className='w-70 h-70 object-contain rounded-xl' />
                    </div>

                    <div className='text-center space-y-4 relative z-10'>
                      <div className='space-y-1'>
                        <p className='text-[9px] font-black text-gray-500 uppercase tracking-widest'>Número del titular</p>
                        <p className='text-xl font-black text-white tracking-tighter'>992 431 858</p>
                        <p className='text-[10px] font-bold text-gray-400 uppercase tracking-tight'>Gino Inga</p>
                      </div>

                      <div className='pt-6 border-t border-white/5'>
                        <div className='flex flex-col items-center gap-4'>
                          <label className={`w-full cursor-pointer group/upload relative`}>
                            <input
                              type="file"
                              className="hidden"
                              accept="image/*"
                              onChange={(e) => setScreenshotFile(e.target.files?.[0] || null)}
                            />
                            <div className={`flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border-2 border-dashed transition-all ${screenshotFile ? 'border-gaming-primary bg-gaming-primary/5' : 'border-white/10 hover:border-white/20 bg-white/[0.02]'}`}>
                              {screenshotFile ? (
                                <>
                                  <FaCheckCircle className='text-gaming-primary text-2xl' />
                                  <span className='text-[10px] font-black text-white uppercase tracking-widest truncate max-w-[200px]'>
                                    {screenshotFile.name}
                                  </span>
                                  <span className='text-[8px] text-gaming-primary uppercase font-bold'>Click para cambiar captura</span>
                                </>
                              ) : (
                                <>
                                  <FaUpload className='text-gray-500 text-xl group-hover/upload:text-white transition-colors' />
                                  <span className='text-[10px] font-black text-gray-400 uppercase tracking-widest group-hover/upload:text-white transition-colors text-center'>
                                    Subir captura de pago (Obligatorio)
                                  </span>
                                </>
                              )}
                            </div>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleYapePlinPayment}
                    disabled={!screenshotFile || isUploading || isPending}
                    className="group relative w-full overflow-hidden rounded-2xl"
                  >
                    <div className={`absolute inset-0 bg-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out ${(!screenshotFile || isUploading || isPending) && 'hidden'}`} />
                    <div className={`relative border border-white/20 group-hover:border-white text-white group-hover:text-black py-5 flex items-center justify-center gap-3 font-black text-[11px] uppercase tracking-[0.3em] transition-all duration-300 ${(!screenshotFile || isUploading || isPending) ? 'bg-white/5 border-white/5 text-white/20 opacity-50' : 'bg-transparent'}`}>
                      {isUploading || isPending ? (
                        <div className='flex items-center gap-3'>
                          <div className='w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin' />
                          <span>Procesando...</span>
                        </div>
                      ) : (
                        <>Finalizar Pago</>
                      )}
                    </div>
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => setCurrentStep(1)}
              className="w-full text-gray-500 hover:text-white transition-colors py-4 text-[10px] uppercase font-bold tracking-[0.4em] flex items-center justify-center gap-3"
            >
              <FaArrowLeft />
              Volver a Detalles
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
