'use client';

import { useState } from 'react';

import { BreadCrumb } from '../BreadCrumb';
import { SearchBar } from '../Inputs';

import { useUser } from '@/hooks/useUser';
import { useNotificationsStream } from '@/services/notificationService';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Icon } from '../Icon';
import { RenderConditional } from '../RenderConditional';
import * as S from './styles';

export interface HeaderProps {
  readonly breadCrumbs?: { name: string; link: string }[];
}

export function Header({
  breadCrumbs = [
    {
      name: 'Página inicial',
      link: '/'
    }
  ]
}: HeaderProps) {
  const router = useRouter();

  const { user } = useUser();
  const [search, setSearch] = useState('');
  const { unreadNotificationsQuantity, setUnreadNotificationsQuantity } =
    useNotificationsStream(user);

  const handleNotificationClick = () => {
    setUnreadNotificationsQuantity(0);
  };

  const handleSearch = async (event) => {
    event.preventDefault();

    router.push(`/search/?title=${search}`);
  };

  const userRoles = {
    ADMIN: 'Administrador',
    COWORKER: 'Colaborador',
    MANAGER: 'Colaborador'
  };

  return (
    <S.Container>
      <RenderConditional conditional={Boolean(user)}>
        <S.ContainerHeader>
          <S.ContainerInfo>
            <S.ContainerUserData>
              <S.UserName>
                Olá, <span>{user?.name}</span>
              </S.UserName>
              <Link
                href="/notifications"
                onClick={handleNotificationClick}
                style={{ display: 'flex', alignItems: 'center' }}
              >
                <Icon className="notification" name="has-notification" width={24} height={18} />
                {unreadNotificationsQuantity > 0 && (
                  <div
                    style={{
                      position: 'relative',
                      top: '-8px',
                      left: '-12px',
                      background: '#eb6209',
                      color: 'white',
                      borderRadius: '50%',
                      padding: '4px',
                      fontSize: '0.8rem',
                      fontWeight: 'bold'
                    }}
                  >
                    {unreadNotificationsQuantity}
                  </div>
                )}
              </Link>
            </S.ContainerUserData>

            <S.UserRole>
              {user?.type === 'A2' ? 'Administrador' : userRoles[user?.role]} em{' '}
              {user?.company?.name}
            </S.UserRole>
          </S.ContainerInfo>

          <S.ContainerSearchbar>
            <SearchBar
              placeholder="Pesquisa"
              onChange={setSearch}
              value={search}
              onSubmit={handleSearch}
            />
          </S.ContainerSearchbar>
        </S.ContainerHeader>

        <RenderConditional conditional={breadCrumbs.length > 1}>
          <BreadCrumb pages={breadCrumbs} />
        </RenderConditional>
      </RenderConditional>
    </S.Container>
  );
}
