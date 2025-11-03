'use client';
import React from 'react';
import './UnauthorizedPage.css';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function UnauthorizedPage({
  title = 'Acesso não autorizado',
  message = 'Parece que você não tem permissão para ver esta página.'
}) {
  const router = useRouter();
  return (
    <div className="unauthorized-container">
      <div className="unauthorized-card">
        <div className="unauthorized-grid">
          {/* Left - Texto */}
          <div className="unauthorized-text">
            <div className="unauthorized-header">
              <div className="unauthorized-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="icon-small"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 11c1.104 0 2 .896 2 2v1H10v-1c0-1.104.896-2 2-2z"
                  />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 11V9a5 5 0 10-10 0v2" />
                  <rect
                    x="4"
                    y="12"
                    width="16"
                    height="8"
                    rx="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h2>Acesso restrito</h2>
            </div>

            <h1>{title}</h1>
            <p>{message}</p>

            <div className="unauthorized-actions">
              <button onClick={() => router.push('/auth/login')} className="btn-primary">
                Fazer login
              </button>

              <button onClick={() => router.push('/')} className="btn-secondary">
                Voltar para a página inicial
              </button>

              <Link href="#" onClick={(e) => e.preventDefault()} className="help-link">
                Precisa de ajuda? Contate o administrador.
              </Link>
            </div>

            <div className="unauthorized-footer-text">
              Se você acredita que isso é um erro, solicite acesso ou faça login com outra conta.
            </div>
          </div>

          {/* Right - Ilustração */}
          <div className="unauthorized-illustration">
            <svg
              viewBox="0 0 600 400"
              className="illustration-svg"
              preserveAspectRatio="xMidYMid meet"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity="0.06" />
                </linearGradient>
              </defs>

              <rect x="20" y="40" rx="20" width="520" height="300" fill="url(#g1)" />

              <g transform="translate(100,60)">
                <rect
                  x="0"
                  y="0"
                  rx="14"
                  width="380"
                  height="240"
                  fill="#ffffff"
                  stroke="#e6e6f0"
                />
                <circle cx="62" cy="60" r="24" fill="#f8fafc" stroke="#e9eef8" />
                <rect x="40" y="120" rx="8" width="280" height="70" fill="#f3f4f6" />
              </g>
            </svg>
          </div>
        </div>

        <div className="unauthorized-footer">
          <div>© {new Date().getFullYear()} A2 - Digital</div>
          <div>Versão 1.0</div>
        </div>
      </div>
    </div>
  );
}
