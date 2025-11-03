'use client';
import React from 'react';

import { Title } from '@/components';
import { ContainerLayout } from '@/components/ContainerLayout';
import { dateFormatted } from '@/utils';
import * as S from './styles';
import { useNotifications } from './useNotifications';

export default function Notifications() {
  const state = useNotifications();

  return (
    <ContainerLayout
      breadCrumbs={[
        {
          name: 'Página inicial',
          link: '/'
        },
        {
          name: 'Notificação',
          link: '/notifications'
        }
      ]}
    >
      <S.Container>
        <Title>Notificação</Title>

        <S.ContainerNotifications>
          {state.notifications.map((item) => (
            <S.NotificationItem
              key={item.id}
              selected={new Date(item.created_at).getTime() === new Date().getTime()}
            >
              <S.NotificationDate>{dateFormatted(new Date(item.created_at))}</S.NotificationDate>
              <S.NotificationDescription
                selected={new Date(item.created_at).getTime() === new Date().getTime()}
              >
                <span>{item.title} - </span>
                {item.content}
              </S.NotificationDescription>
            </S.NotificationItem>
          ))}
        </S.ContainerNotifications>
      </S.Container>
    </ContainerLayout>
  );
}
