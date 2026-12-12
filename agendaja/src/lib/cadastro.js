export function usuarioJaCadastrado(data, error) {
    if (error) {
        return error.code === 'user_already_exists'
            || error.code === 'email_exists'
            || error.message === 'User already registered';
    }

    return !data?.session
        && Array.isArray(data?.user?.identities)
        && data.user.identities.length === 0;
}
