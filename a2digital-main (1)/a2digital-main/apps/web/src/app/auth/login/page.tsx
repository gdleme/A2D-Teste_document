'use client';

import Link from 'next/link';
import React from 'react';

import { useLogin } from './useLogin';

import { RenderConditional } from '@/components';
import { CustomSpinner } from '@/components/Spinner';
import './styles.css';

export default function () {
  const { email, handleBack, handleSubmit, loading, failure, handleChange, success } = useLogin();

  return (
    <div className="container">
      <div className="content">
        <div className="left">
          <img alt="logo" src="/images/auth-logo.png" />
          <h1>Bem vindo!</h1>
          <p>Digite seu e-mail e senha para login.</p>

          <RenderConditional conditional={!success}>
            <label>Seu email</label>
            <input
              type="email"
              value={email}
              autoComplete="email"
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder="Informe seu email cadastrado"
              onChange={(event) => handleChange(event.target.value)}
            />

            <p className={`description ${failure ? 'error' : ''}`}>
              {failure ? failure : 'O link de acesso será enviado ao endereço informado'}
            </p>
          </RenderConditional>

          <RenderConditional conditional={success}>
            <div className="container-info">
              <p>Link de acesso enviado para o endereço:</p>
              <p>{email}</p>
              <p>
                Verifique sua caixa de entrada e spam. Receberá a mensagem{<br />}apenas se o
                endereço houve sido cadastrado previamente.
              </p>
            </div>
          </RenderConditional>
          <button disabled={!email} onClick={success ? handleBack : loading ? null : handleSubmit}>
            {success ? (
              'Voltar'
            ) : loading ? (
              <CustomSpinner styles={{ width: 18, height: 18 }} />
            ) : (
              'Enviar link de acesso'
            )}
          </button>

          <p className="text">
            Ao continuar, você concorda com as{' '}
            <span>
              <Link href="/politica-de-uso">
                Políticas de Uso e Proteção de dados da{<br className="hidden" />}A2 Digital
              </Link>
            </span>
            . Por favor, verifique a{' '}
            <span>
              <Link href="/politica-de-privacidade">Política de Privacidade e Cookies</Link>
            </span>
            .
          </p>
          <RenderConditional conditional={!success}>
            <Link className="has-back" href="https://a2solucoesinteligentes.com.br/">
              Voltar para página inicial de A2 Soluções Inteligentes
            </Link>
          </RenderConditional>
        </div>
        <div className="right">
          <h1>A burocracia sob controle.{<br className="hidden" />}A eficiência ao seu alcance.</h1>
          <img src="/images/auth-background.png" />
        </div>
      </div>
    </div>
  );
}
