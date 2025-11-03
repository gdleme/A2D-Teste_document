/* eslint-disable max-len */
'use client';

import React from 'react';

import { ROUTERS } from '@/schemas/Routes';
import Link from 'next/link';

import * as Icons from '@/components/Icon/Icons';

import { RenderConditional } from '../RenderConditional';
import './styles.css';
import { useSidebar } from './useSidebar';

export function Sidebar() {
  const {
    ref,
    menus,
    showMenu,
    showMenuMobile,
    isInputVisible,
    showSubMenuItem,
    showSearchInputMobile,
    ...state
  } = useSidebar();

  return (
    <>
      <div className="sidebar-mobile">
        <Link href="/">
          <img src="/images/logo-md.png" alt="logo" />
        </Link>
        <div
          className={`container-search ${showSearchInputMobile ? 'container-search-open' : ''}`}
          onClick={state.handleSubmitSearch}
        >
          <RenderConditional conditional={showSearchInputMobile}>
            <input
              value={state.search}
              className="input-mobile"
              placeholder="o que procura?"
              onKeyDown={state.handleKeyDown}
              onChange={(e) => state.setSearch(e.target.value)}
            />
          </RenderConditional>
          <Icons.SearchIcon />
        </div>

        <div className="container-drawer-icon" onClick={state.handleOpenMenuMobile}>
          {!showMenuMobile ? <Icons.MenuIcon /> : <Icons.MenuCloseIcon style={{ marginTop: 3 }} />}
        </div>
      </div>

      <div
        ref={ref}
        className={`sidebar ${!showMenuMobile && !showMenu ? 'sidebar-close hidden ' : showMenu ? 'sidebar-open' : 'sidebar-close'}`}
      >
        <RenderConditional conditional={!showMenu}>
          <Link href="/">
            <img className="logo" src="/images/logo-md.png" alt="logo" />
          </Link>
        </RenderConditional>

        <RenderConditional conditional={showMenu}>
          <Link href="/">
            <img className="logo-open" src="/images/logo.png" alt="logo" />
          </Link>
        </RenderConditional>

        <div
          className={`input-search ${showMenu ? 'input-search-open' : isInputVisible ? 'input-search-open-2' : 'input-search-close'}`}
        >
          <Icons.SearchIcon onClick={() => state.setIsInputVisible(!isInputVisible)} />
          <RenderConditional conditional={isInputVisible || showMenu}>
            <input
              value={state.search}
              placeholder="o que procura?"
              onKeyDown={state.handleKeyDown}
              onChange={(e) => state.setSearch(e.target.value)}
            />
          </RenderConditional>
        </div>

        <ul className={`menu ${showMenu ? 'menu-open' : 'menu-close'}`}>
          <RenderConditional conditional={!showMenu}>
            <li className="menu-item menu-item-close" onClick={state.handleToggleMenu}>
              <Icons.MenuIcon />
            </li>
          </RenderConditional>
          <RenderConditional conditional={showMenu}>
            <li className="menu-item menu-item-open" onClick={state.handleCloseMenu}>
              <Icons.MenuCloseIcon />
            </li>
          </RenderConditional>
          {menus.map((item, index) => (
            <React.Fragment key={item.id}>
              <RenderConditional conditional={item.subMenuItems.length === 0}>
                <Link
                  href={state.disabled ? '#' : item.id}
                  className={`${showMenu ? 'menu-item menu-item-open' : 'menu-item menu-item-close'} ${state.hasActive(item.id) ? 'active2' : ''}`}
                >
                  {item.icon()} <p>{item.label}</p>
                </Link>
              </RenderConditional>

              <RenderConditional conditional={item.subMenuItems.length > 0 && showMenu}>
                <li
                  className={`${showMenu ? 'menu-item menu-item-open' : 'menu-item menu-item-close'}`}
                >
                  <ul
                    style={{ zIndex: showSubMenuItem === index ? 111 : 0 }}
                    className={`${showSubMenuItem === index && showMenu ? 'sub-menu-show-menu-open' : 'sub-menu-show-menu-close'} ${state.hasActive(item.id) ? 'active-sub-menu' : ''}`}
                  >
                    <li
                      // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                      key={index}
                      onClick={() =>
                        state.setShowSubMenuItem(index === showSubMenuItem ? null : index)
                      }
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: 8
                      }}
                    >
                      {item.icon()} <p style={{ flex: 1, marginLeft: 20 }}>{item.label}</p>{' '}
                      <Icons.DownIcon className="down-icon" />
                    </li>

                    <RenderConditional conditional={showSubMenuItem === index}>
                      {item.subMenuItems.map((subMenuItem, index) => (
                        // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                        <Link href={state.disabled ? '#' : subMenuItem.id} key={index}>
                          <p>{subMenuItem.label}</p>
                        </Link>
                      ))}
                    </RenderConditional>
                  </ul>
                </li>
              </RenderConditional>

              <RenderConditional conditional={item.subMenuItems.length > 0 && !showMenu}>
                <li
                  className={`sub-menu-item ${showSubMenuItem === index ? 'sub-menu-item-open' : ''}`}
                >
                  <ul
                    className={`${showSubMenuItem === index ? 'sub-menu-open' : showSubMenuItem !== index ? 'sub-menu-close' : ''} ${state.hasActive(item.id) ? 'active-sub-menu' : ''}`}
                  >
                    <li
                      onClick={() =>
                        state.setShowSubMenuItem(showSubMenuItem === index ? null : index)
                      }
                    >
                      {item.icon()}
                      <p style={{ color: 'black' }}>{item.label}</p>
                      <Icons.DownIcon className="down-icon" />
                    </li>
                    {item.subMenuItems.map((item) => (
                      <Link key={item.id} href={state.disabled ? '#' : item.id}>
                        <p>{item.label}</p>
                      </Link>
                    ))}
                  </ul>
                </li>
              </RenderConditional>
            </React.Fragment>
          ))}
        </ul>

        <ul className={`footer ? ${showMenu ? undefined : 'footer-close'}`}>
          <Link
            href={ROUTERS.CONTACT}
            className={`footer-item ${showMenu ? 'footer-item-open' : 'footer-item-close'}`}
          >
            <Icons.ContactIcon />
            <p>Fale Conosco</p>
          </Link>

          <li
            className={`footer-item ${showMenu ? 'profile-open' : 'footer-item-close profile-close'}`}
          >
            <div className="profile">
              <Icons.ProfileIcon />
            </div>
            <div>
              <p>{state.user?.name}</p>
              <div className="description">
                {state.user?.role} - {state.user?.company?.name}
              </div>
            </div>
          </li>

          <li
            className={`footer-item ${showMenu ? 'logout' : 'footer-item-close'}`}
            onClick={state.handleLogout}
          >
            <Icons.LogoutIcon /> <p>Log out</p>
          </li>
        </ul>
      </div>
    </>
  );
}
