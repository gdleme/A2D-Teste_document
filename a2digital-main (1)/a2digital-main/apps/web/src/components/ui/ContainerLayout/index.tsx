import { Sidebar } from '@/components/side-bar';
import './styles.css';
import type React from 'react';

interface NewContainerLayoutProps {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  contentStyle?: React.CSSProperties;
}

export function NewContainerLayout(props: NewContainerLayoutProps) {
  return (
    <div style={props.style} className={`container ${props.className ?? ''}`}>
      <Sidebar />
      <div className="content" style={props.contentStyle}>
        {props.children}
      </div>
    </div>
  );
}

interface NewCardProps {
  className?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export function NewCard(props: NewCardProps) {
  return (
    <div style={props.style} className={`card ${props.className}`}>
      {props.children}
    </div>
  );
}
