import { supabase } from '../supabase/client';

interface IAuthLogin {
	email: string;
	password: string;
}

interface IAuthRegister {
	email: string;
	password: string;
	fullName: string;
	phone?: string;
}

export const signUp = async ({
	email,
	password,
	fullName,
	phone,
}: IAuthRegister) => {
	try {
		// 1. Crear o Registrar usuario con metadata
		const { data, error } = await supabase.auth.signUp({
			email,
			password,
			options: {
				data: {
					full_name: fullName,
					phone: phone || null,
				}
			}
		});

		if (error) {
			console.log('Error en auth.signUp:', error);
			throw new Error(error.message);
		}

		const userId = data.user?.id;
		if (!userId) {
			throw new Error('No se pudo obtener el ID del usuario tras el registro.');
		}

		// 2. Autenticar al usuario (solo si no se autenticó automáticamente)
		// Supabase inicia sesión automáticamente si 'Confirm Email' está desactivado.
		let currentSession = data.session;

		if (!currentSession) {
			const { data: signInData, error: signInError } =
				await supabase.auth.signInWithPassword({
					email,
					password,
				});

			if (signInError) {
				console.log('Error en signInWithPassword durante registro:', signInError);
				// Si falla aquí después de un signUp exitoso, es MUY probable que sea por confirmación de email
				if (signInError.message.includes('Email not confirmed') || signInError.status === 400) {
					throw new Error('Cuenta creada con éxito. Por favor, revisa tu correo electrónico para confirmar tu cuenta y poder iniciar sesión.');
				}
				throw new Error('Error al iniciar sesión tras el registro. Por favor, intenta entrar manualmente.');
			}
			currentSession = signInData.session;
		}

		// 3. Insertar el rol por defecto - CUSTOMER (Cliente)
		// Nota: Esto fallará si la RLS requiere estar autenticado y el email no está verificado.
		const { error: roleError } = await supabase
			.from('user_roles')
			.insert({
				user_id: userId,
				role: 'customer',
			});

		if (roleError) {
			console.log('Error al insertar rol:', roleError);
			// No lanzamos error aquí para no bloquear el proceso si el usuario ya existe en auth pero no en roles
		}

		// 4. Insertar los datos del usuario en la tabla customers (Clientes)
		const { error: customerError } = await supabase
			.from('customers')
			.insert({
				user_id: userId,
				full_name: fullName,
				phone: phone || null,
				email: email,
			});

		if (customerError) {
			console.log('Error insertando en customers:', customerError);
			throw new Error(`Error al crear el perfil de cliente: ${customerError.message}`);
		}

		return data;
	} catch (error) {
		console.log('Error detallado en signUp:', error);
		if (error instanceof Error) {
			throw error;
		}
		throw new Error('Ocurrió un error inesperado al registrar el usuario');
	}
};


export const signIn = async ({ email, password }: IAuthLogin) => {
	const { data, error } = await supabase.auth.signInWithPassword({
		email,
		password,
	});

	if (error) {
		console.log(error);
		throw new Error('Email o contraseña incorrectos');
	}

	return data;
};

export const signOut = async () => {
	const { error } = await supabase.auth.signOut();

	if (error) {
		console.log(error);
		throw new Error('Error al cerrar sesión');
	}
};

export const getSession = async () => {
	const { data, error } = await supabase.auth.getSession();

	if (error) {
		console.log(error);
		throw new Error('Error al obtener la sesión');
	}

	return data;
};

export default signUp;

export const getUserData = async (userId: string) => {
	const { data, error } = await supabase
		.from('customers')
		.select('*')
		.eq('user_id', userId)
		.single();

	if (error) {
		console.log(error);
		throw new Error('Error al obtener los datos del usuario');
	}

	return data;
};

export const getUserRole = async (userId: string) => {
	const { data, error } = await supabase
		.from('user_roles')
		.select('role')
		.eq('user_id', userId)
		.single();

	if (error) {
		console.log(error);
		throw new Error('Error al obtener el rol del usuario');
	}

	return data.role;
}