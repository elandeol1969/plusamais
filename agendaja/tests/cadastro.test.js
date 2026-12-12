import { test } from 'node:test';
import assert from 'node:assert/strict';
import { usuarioJaCadastrado } from '../src/lib/cadastro.js';

test('identifica usuário existente pela resposta ofuscada do Supabase', () => {
    assert.equal(usuarioJaCadastrado({ user: { identities: [] }, session: null }, null), true);
});

test('identifica erros de usuário ou e-mail já cadastrado', () => {
    for (const error of [
        { code: 'user_already_exists' },
        { code: 'email_exists' },
        { message: 'User already registered' },
    ]) {
        assert.equal(usuarioJaCadastrado(null, error), true);
    }
});

test('não confunde cadastros novos, respostas incompletas ou outros erros com duplicidade', () => {
    assert.equal(usuarioJaCadastrado({ user: { identities: [{}] }, session: null }, null), false);
    assert.equal(usuarioJaCadastrado({ user: { identities: [] }, session: {} }, null), false);
    assert.equal(usuarioJaCadastrado({ user: {}, session: null }, null), false);
    assert.equal(usuarioJaCadastrado(null, { code: 'over_email_send_rate_limit' }), false);
});
