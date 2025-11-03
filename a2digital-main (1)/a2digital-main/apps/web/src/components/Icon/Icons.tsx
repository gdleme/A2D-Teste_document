/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable max-len */
import React, { type SVGProps } from 'react';

export function TableTag(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      {...props}
    >
      <path
        d="M22.6663 9.3335L9.33301 22.6668M22.6663 9.3335H10.6663M22.6663 9.3335V21.3335"
        stroke="#25CD25"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowLeft(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="15"
      viewBox="0 0 14 15"
      fill="none"
      {...props}
    >
      <path
        d="M2.91699 7.11165H11.0837M11.0837 7.11165L8.75033 9.44499M11.0837 7.11165L8.75033 4.77832"
        stroke="#EB6209"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowDown(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="17"
      viewBox="0 0 16 17"
      fill="none"
      {...props}
    >
      <path
        d="M7.99967 3.94482V13.2782M7.99967 13.2782L12.6663 8.61149M7.99967 13.2782L3.33301 8.61149"
        stroke="#667085"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowUp(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="17"
      viewBox="0 0 16 17"
      fill="none"
      {...props}
    >
      <path
        d="M7.99967 13.2782V3.94482M7.99967 3.94482L3.33301 8.61149M7.99967 3.94482L12.6663 8.61149"
        stroke="#667085"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FilterIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="21"
      viewBox="0 0 20 21"
      fill="none"
      {...props}
    >
      <path
        d="M5 10.6113H15M2.5 5.61133H17.5M7.5 15.6113H12.5"
        stroke="#344054"
        strokeWidth="1.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ExportIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="21"
      viewBox="0 0 20 21"
      fill="none"
      {...props}
    >
      <path
        d="M6.66699 14.778L10.0003 18.1113M10.0003 18.1113L13.3337 14.778M10.0003 18.1113V10.6113M16.667 14.5637C17.6849 13.723 18.3337 12.4513 18.3337 11.028C18.3337 8.49669 16.2816 6.44466 13.7503 6.44466C13.5682 6.44466 13.3979 6.34966 13.3054 6.19278C12.2187 4.34869 10.2124 3.11133 7.91699 3.11133C4.46521 3.11133 1.66699 5.90955 1.66699 9.36133C1.66699 11.0831 2.3632 12.6422 3.48945 13.7726"
        stroke="#344054"
        strokeWidth="1.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowDownIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      {...props}
    >
      <path
        d="M3.5 5.25L7 8.75L10.5 5.25"
        stroke="#7D7D7D"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DeleteIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      {...props}
    >
      <path
        d="M13.3333 5.00002V4.33335C13.3333 3.39993 13.3333 2.93322 13.1517 2.5767C12.9919 2.2631 12.7369 2.00813 12.4233 1.84834C12.0668 1.66669 11.6001 1.66669 10.6667 1.66669H9.33333C8.39991 1.66669 7.9332 1.66669 7.57668 1.84834C7.26308 2.00813 7.00811 2.2631 6.84832 2.5767C6.66667 2.93322 6.66667 3.39993 6.66667 4.33335V5.00002M8.33333 9.58335V13.75M11.6667 9.58335V13.75M2.5 5.00002H17.5M15.8333 5.00002V14.3334C15.8333 15.7335 15.8333 16.4336 15.5608 16.9683C15.3212 17.4387 14.9387 17.8212 14.4683 18.0609C13.9335 18.3334 13.2335 18.3334 11.8333 18.3334H8.16667C6.76654 18.3334 6.06647 18.3334 5.53169 18.0609C5.06129 17.8212 4.67883 17.4387 4.43915 16.9683C4.16667 16.4336 4.16667 15.7335 4.16667 14.3334V5.00002"
        stroke="#344054"
        strokeWidth="1.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export const SearchIcon = React.memo((props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="21"
      viewBox="0 0 20 21"
      fill="none"
      {...props}
    >
      <path
        d="M17.5 18.1118L12.5 13.1118M2.5 8.94515C2.5 9.71119 2.65088 10.4697 2.94404 11.1775C3.23719 11.8852 3.66687 12.5283 4.20854 13.0699C4.75022 13.6116 5.39328 14.0413 6.10101 14.3344C6.80875 14.6276 7.56729 14.7785 8.33333 14.7785C9.09938 14.7785 9.85792 14.6276 10.5657 14.3344C11.2734 14.0413 11.9164 13.6116 12.4581 13.0699C12.9998 12.5283 13.4295 11.8852 13.7226 11.1775C14.0158 10.4697 14.1667 9.71119 14.1667 8.94515C14.1667 8.17911 14.0158 7.42056 13.7226 6.71283C13.4295 6.0051 12.9998 5.36204 12.4581 4.82036C11.9164 4.27868 11.2734 3.849 10.5657 3.55585C9.85792 3.2627 9.09938 3.11182 8.33333 3.11182C7.56729 3.11182 6.80875 3.2627 6.10101 3.55585C5.39328 3.849 4.75022 4.27868 4.20854 4.82036C3.66687 5.36204 3.23719 6.0051 2.94404 6.71283C2.65088 7.42056 2.5 8.17911 2.5 8.94515Z"
        stroke="#344054"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

export const DashboardIcon = React.memo((props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="17"
      viewBox="0 0 16 17"
      fill="none"
      {...props}
    >
      <path
        d="M6 14.8352V10.8352C6 10.4816 6.14048 10.1424 6.39052 9.8924C6.64057 9.64235 6.97971 9.50187 7.33333 9.50187H8.66667C9.02029 9.50187 9.35943 9.64235 9.60948 9.8924C9.85952 10.1424 10 10.4816 10 10.8352V14.8352M3.33333 8.83521H2L8 2.83521L14 8.83521H12.6667V13.5019C12.6667 13.8555 12.5262 14.1946 12.2761 14.4447C12.0261 14.6947 11.687 14.8352 11.3333 14.8352H4.66667C4.31304 14.8352 3.97391 14.6947 3.72386 14.4447C3.47381 14.1946 3.33333 13.8555 3.33333 13.5019V8.83521Z"
        stroke="#7D7D7D"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

export const OrderIcon = React.memo((props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      {...props}
    >
      <path
        d="M5.99999 3.33333H4.66666C4.31304 3.33333 3.9739 3.47381 3.72385 3.72386C3.4738 3.97391 3.33333 4.31304 3.33333 4.66667V12.6667C3.33333 13.0203 3.4738 13.3594 3.72385 13.6095C3.9739 13.8595 4.31304 14 4.66666 14H11.3333C11.6869 14 12.0261 13.8595 12.2761 13.6095C12.5262 13.3594 12.6667 13.0203 12.6667 12.6667V4.66667C12.6667 4.31304 12.5262 3.97391 12.2761 3.72386C12.0261 3.47381 11.6869 3.33333 11.3333 3.33333H9.99999M5.99999 3.33333C5.99999 2.97971 6.14047 2.64057 6.39052 2.39052C6.64057 2.14048 6.97971 2 7.33333 2H8.66666C9.02028 2 9.35942 2.14048 9.60947 2.39052C9.85952 2.64057 9.99999 2.97971 9.99999 3.33333M5.99999 3.33333C5.99999 3.68696 6.14047 4.02609 6.39052 4.27614C6.64057 4.52619 6.97971 4.66667 7.33333 4.66667H8.66666C9.02028 4.66667 9.35942 4.52619 9.60947 4.27614C9.85952 4.02609 9.99999 3.68696 9.99999 3.33333M5.99999 11.3333V8.66667M7.99999 11.3333V10.6667M9.99999 11.3333V10"
        stroke="#7D7D7D"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

export const RatingIcon = React.memo((props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      {...props}
    >
      <path
        d="M7.99997 11.8333L3.8853 13.9967L4.6713 9.41467L1.33797 6.17L5.93797 5.50334L7.9953 1.33467L10.0526 5.50334L14.6526 6.17L11.3193 9.41467L12.1053 13.9967L7.99997 11.8333Z"
        stroke="#7D7D7D"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

export const PriceIcon = React.memo((props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      {...props}
    >
      <path
        d="M9 5.33333H7.33333C7.06812 5.33333 6.81376 5.43869 6.62623 5.62623C6.43869 5.81376 6.33333 6.06812 6.33333 6.33333C6.33333 6.59855 6.43869 6.8529 6.62623 7.04044C6.81376 7.22798 7.06812 7.33333 7.33333 7.33333H8C8.26522 7.33333 8.51957 7.43869 8.70711 7.62623C8.89464 7.81376 9 8.06812 9 8.33333C9 8.59855 8.89464 8.8529 8.70711 9.04044C8.51957 9.22798 8.26522 9.33333 8 9.33333H6.33333M7.66667 9.33333V10.3333M7.66667 4.33333V5.33333M3 14V3.33333C3 2.97971 3.14048 2.64057 3.39052 2.39052C3.64057 2.14048 3.97971 2 4.33333 2H11C11.3536 2 11.6928 2.14048 11.9428 2.39052C12.1929 2.64057 12.3333 2.97971 12.3333 3.33333V14L10.3333 12.6667L9 14L7.66667 12.6667L6.33333 14L5 12.6667L3 14Z"
        stroke="#7D7D7D"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

export const MarketingIcon = React.memo((props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      {...props}
    >
      <path
        d="M6.66667 2.66667L9.33334 13.3333M8.00001 8.00001L2.66667 9.33334M2.66667 4.00001C2.66667 3.64638 2.80715 3.30724 3.0572 3.0572C3.30724 2.80715 3.64638 2.66667 4.00001 2.66667H12C12.3536 2.66667 12.6928 2.80715 12.9428 3.0572C13.1929 3.30724 13.3333 3.64638 13.3333 4.00001V12C13.3333 12.3536 13.1929 12.6928 12.9428 12.9428C12.6928 13.1929 12.3536 13.3333 12 13.3333H4.00001C3.64638 13.3333 3.30724 13.1929 3.0572 12.9428C2.80715 12.6928 2.66667 12.3536 2.66667 12V4.00001Z"
        stroke="#7D7D7D"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

export const UsersIcon = React.memo((props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="17"
      viewBox="0 0 16 17"
      fill="none"
      {...props}
    >
      <path
        d="M2 14.5V13.1667C2 12.4594 2.28095 11.7811 2.78105 11.281C3.28115 10.781 3.95942 10.5 4.66667 10.5H7.33333C8.04058 10.5 8.71885 10.781 9.21895 11.281C9.71905 11.7811 10 12.4594 10 13.1667V14.5M10.6667 2.58667C11.2403 2.73354 11.7487 3.06714 12.1118 3.53488C12.4748 4.00262 12.6719 4.57789 12.6719 5.17C12.6719 5.76212 12.4748 6.33739 12.1118 6.80513C11.7487 7.27287 11.2403 7.60647 10.6667 7.75334M14 14.5V13.1667C13.9966 12.5781 13.7986 12.0072 13.4368 11.5429C13.0751 11.0787 12.5699 10.7471 12 10.6M3.33333 5.16667C3.33333 5.87391 3.61428 6.55219 4.11438 7.05229C4.61448 7.55238 5.29276 7.83333 6 7.83333C6.70724 7.83333 7.38552 7.55238 7.88562 7.05229C8.38572 6.55219 8.66667 5.87391 8.66667 5.16667C8.66667 4.45942 8.38572 3.78115 7.88562 3.28105C7.38552 2.78095 6.70724 2.5 6 2.5C5.29276 2.5 4.61448 2.78095 4.11438 3.28105C3.61428 3.78115 3.33333 4.45942 3.33333 5.16667Z"
        stroke="#7D7D7D"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

export const DownIcon = React.memo((props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      {...props}
    >
      <path
        d="M4 6L8 10L12 6"
        stroke="#7D7D7D"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

export const UpIcon = React.memo((props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      {...props}
    >
      <path
        d="M4 10L8 6L12 10"
        stroke="#131313"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

export const ContactIcon = React.memo((props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      {...props}
    >
      <path
        d="M2 13.3333L2.86667 10.7333C1.31733 8.442 1.916 5.48533 4.26667 3.81733C6.61733 2.15 9.99333 2.28666 12.1633 4.13733C14.3333 5.98866 14.6267 8.98133 12.8493 11.138C11.072 13.2947 7.77267 13.948 5.13333 12.6667L2 13.3333Z"
        stroke="#7D7D7D"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

export const ProfileIcon = React.memo((props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="21"
      height="20"
      viewBox="0 0 21 20"
      fill="none"
      {...props}
    >
      <path
        d="M16.9 17.2V15.6C16.9 14.7513 16.5628 13.9374 15.9627 13.3372C15.3626 12.7371 14.5487 12.4 13.7 12.4H7.29999C6.4513 12.4 5.63737 12.7371 5.03725 13.3372C4.43713 13.9374 4.09999 14.7513 4.09999 15.6V17.2M13.7 5.99999C13.7 7.7673 12.2673 9.19999 10.5 9.19999C8.73268 9.19999 7.29999 7.7673 7.29999 5.99999C7.29999 4.23268 8.73268 2.79999 10.5 2.79999C12.2673 2.79999 13.7 4.23268 13.7 5.99999Z"
        stroke="#EB660F"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

export const LogoutIcon = React.memo((props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      {...props}
    >
      <path
        d="M9.33333 5.33332V3.99999C9.33333 3.64637 9.19286 3.30723 8.94281 3.05718C8.69276 2.80713 8.35362 2.66666 8 2.66666H3.33333C2.97971 2.66666 2.64057 2.80713 2.39052 3.05718C2.14048 3.30723 2 3.64637 2 3.99999V12C2 12.3536 2.14048 12.6928 2.39052 12.9428C2.64057 13.1928 2.97971 13.3333 3.33333 13.3333H8C8.35362 13.3333 8.69276 13.1928 8.94281 12.9428C9.19286 12.6928 9.33333 12.3536 9.33333 12V10.6667M6 7.99999H14M14 7.99999L12 5.99999M14 7.99999L12 9.99999"
        stroke="#B01212"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

export const MenuIcon = React.memo((props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="17"
      viewBox="0 0 16 17"
      fill="none"
      {...props}
    >
      <path
        d="M3 6.83521H13M3 9.33521H13M3 11.8352H13"
        stroke="#7D7D7D"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

export const ActionsIcon = React.memo((props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      {...props}
    >
      <path
        d="M10.3333 11.3333C10.5985 11.3333 10.8528 11.4387 11.0404 11.6262C11.2279 11.8138 11.3333 12.0681 11.3333 12.3333C11.3333 12.5985 11.2279 12.8529 11.0404 13.0404C10.8528 13.228 10.5985 13.3333 10.3333 13.3333C10.068 13.3333 9.81368 13.228 9.62614 13.0404C9.43861 12.8529 9.33325 12.5985 9.33325 12.3333C9.33325 12.0681 9.43861 11.8138 9.62614 11.6262C9.81368 11.4387 10.068 11.3333 10.3333 11.3333ZM10.3333 6.66667C10.5985 6.66667 10.8528 6.77202 11.0404 6.95956C11.2279 7.1471 11.3333 7.40145 11.3333 7.66667C11.3333 7.93188 11.2279 8.18624 11.0404 8.37377C10.8528 8.56131 10.5985 8.66667 10.3333 8.66667C10.068 8.66667 9.81368 8.56131 9.62614 8.37377C9.43861 8.18624 9.33325 7.93188 9.33325 7.66667C9.33325 7.40145 9.43861 7.1471 9.62614 6.95956C9.81368 6.77202 10.068 6.66667 10.3333 6.66667ZM10.3333 2C10.5985 2 10.8528 2.10536 11.0404 2.29289C11.2279 2.48043 11.3333 2.73478 11.3333 3C11.3333 3.26522 11.2279 3.51957 11.0404 3.70711C10.8528 3.89464 10.5985 4 10.3333 4C10.068 4 9.81368 3.89464 9.62614 3.70711C9.43861 3.51957 9.33325 3.26522 9.33325 3C9.33325 2.73478 9.43861 2.48043 9.62614 2.29289C9.81368 2.10536 10.068 2 10.3333 2Z"
        fill="#667085"
      />
    </svg>
  );
});

export const ViewIcon = React.memo((props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      width="20"
      height="16"
      viewBox="0 0 20 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M0.833374 8.00001C0.833374 8.00001 4.16671 1.33334 10 1.33334C15.8334 1.33334 19.1667 8.00001 19.1667 8.00001C19.1667 8.00001 15.8334 14.6667 10 14.6667C4.16671 14.6667 0.833374 8.00001 0.833374 8.00001Z"
        stroke="#6C778B"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 10.5C11.3808 10.5 12.5 9.38072 12.5 8.00001C12.5 6.6193 11.3808 5.50001 10 5.50001C8.61933 5.50001 7.50004 6.6193 7.50004 8.00001C7.50004 9.38072 8.61933 10.5 10 10.5Z"
        stroke="#6C778B"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

export const EditIcon = React.memo((props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M1.75 12.25H2.81875L10.15 4.91875L9.08125 3.85L1.75 11.1812V12.25ZM0.25 13.75V10.5625L10.15 0.68125C10.3 0.54375 10.4656 0.4375 10.6469 0.3625C10.8281 0.2875 11.0188 0.25 11.2188 0.25C11.4187 0.25 11.6125 0.2875 11.8 0.3625C11.9875 0.4375 12.15 0.55 12.2875 0.7L13.3188 1.75C13.4688 1.8875 13.5781 2.05 13.6469 2.2375C13.7156 2.425 13.75 2.6125 13.75 2.8C13.75 3 13.7156 3.19062 13.6469 3.37187C13.5781 3.55312 13.4688 3.71875 13.3188 3.86875L3.4375 13.75H0.25ZM9.60625 4.39375L9.08125 3.85L10.15 4.91875L9.60625 4.39375Z"
        fill="#6C778B"
      />
    </svg>
  );
});

export const DownloadIcon = React.memo((props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="#6C778B"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M14 11.4286V14.4286H2V11.4286H0V14.4286C0 15.5286 0.9 16.4286 2 16.4286H14C15.1 16.4286 16 15.5286 16 14.4286V11.4286H14ZM13 7.42859L11.59 6.01859L9 8.59859V0.428589H7V8.59859L4.41 6.01859L3 7.42859L8 12.4286L13 7.42859Z"
        fill="#6C778B"
      />
    </svg>
  );
});
export const UploadIcon = React.memo((props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="#6C778B"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      {...props}
    >
      <path
        fill="var(black)"
        d="M18 15v3H6v-3H4v3c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-3h-2ZM7 9l1.41 1.41L11 7.83V16h2V7.83l2.59 2.58L17 9l-5-5-5 5Z"
      />
    </svg>
  );
});

export const AddIcon = React.memo((props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M8.25 12.75H9.75V9.75H12.75V8.25H9.75V5.25H8.25V8.25H5.25V9.75H8.25V12.75ZM9 16.5C7.9625 16.5 6.9875 16.3063 6.075 15.9188C5.1625 15.5188 4.36875 14.9812 3.69375 14.3062C3.01875 13.6312 2.48125 12.8375 2.08125 11.925C1.69375 11.0125 1.5 10.0375 1.5 9C1.5 7.9625 1.69375 6.9875 2.08125 6.075C2.48125 5.1625 3.01875 4.36875 3.69375 3.69375C4.36875 3.01875 5.1625 2.4875 6.075 2.1C6.9875 1.7 7.9625 1.5 9 1.5C10.0375 1.5 11.0125 1.7 11.925 2.1C12.8375 2.4875 13.6313 3.01875 14.3063 3.69375C14.9813 4.36875 15.5125 5.1625 15.9 6.075C16.3 6.9875 16.5 7.9625 16.5 9C16.5 10.0375 16.3 11.0125 15.9 11.925C15.5125 12.8375 14.9813 13.6312 14.3063 14.3062C13.6313 14.9812 12.8375 15.5188 11.925 15.9188C11.0125 16.3063 10.0375 16.5 9 16.5ZM9 15C10.675 15 12.0938 14.4187 13.2563 13.2562C14.4188 12.0937 15 10.675 15 9C15 7.325 14.4188 5.90625 13.2563 4.74375C12.0938 3.58125 10.675 3 9 3C7.325 3 5.90625 3.58125 4.74375 4.74375C3.58125 5.90625 3 7.325 3 9C3 10.675 3.58125 12.0937 4.74375 13.2562C5.90625 14.4187 7.325 15 9 15Z"
        fill="#6C778B"
      />
    </svg>
  );
});

export const MenuCloseIcon = React.memo((props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      {...props}
    >
      <path
        d="M12.3333 5H3M3 7.66667H7.66667M7.66667 10.3333H3M10.3333 9L13 11.6667M13 9L10.3333 11.6667"
        stroke="#7D7D7D"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

export const ScrollIcon = React.memo((props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="8"
      height="20"
      viewBox="0 0 8 20"
      fill="none"
      {...props}
    >
      <path
        d="M4 15V1M4 15C3.46957 15 2.96086 15.2107 2.58579 15.5858C2.21071 15.9609 2 16.4696 2 17C2 17.5304 2.21071 18.0391 2.58579 18.4142C2.96086 18.7893 3.46957 19 4 19C4.53043 19 5.03914 18.7893 5.41421 18.4142C5.78929 18.0391 6 17.5304 6 17C6 16.4696 5.78929 15.9609 5.41421 15.5858C5.03914 15.2107 4.53043 15 4 15ZM4 1L7 4M4 1L1 4"
        stroke="#000000"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

export const ArrowUpIcon = React.memo((props: SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      {...props}
    >
      <path
        d="M3.5 8.75L7 5.25L10.5 8.75"
        stroke="#7D7D7D"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
});

export const SelectUpIcon = React.memo((props: SVGProps<SVGSVGElement>) => (
  <svg
    fill="var(--neutral-30)"
    xmlns="http://www.w3.org/2000/svg"
    width="14px"
    height="14px"
    viewBox="0 0 52 52"
    enableBackground="new 0 0 52 52"
    xmlSpace="preserve"
    {...props}
  >
    <path d="M43.7,38H8.3c-1,0-1.7-1.3-0.9-2.2l17.3-21.2c0.6-0.8,1.9-0.8,2.5,0l17.5,21.2C45.4,36.7,44.8,38,43.7,38z" />
  </svg>
));

export const SelectDownIcon = React.memo((props: SVGProps<SVGSVGElement>) => (
  <svg
    fill="var(--neutral-30)"
    xmlns="http://www.w3.org/2000/svg"
    width="14px"
    height="14px"
    viewBox="0 0 52 52"
    enableBackground="new 0 0 52 52"
    xmlSpace="preserve"
    {...props}
  >
    <path d="M8.3,14h35.4c1,0,1.7,1.3,0.9,2.2L27.3,37.4c-0.6,0.8-1.9,0.8-2.5,0L7.3,16.2C6.6,15.3,7.3,14,8.3,14z" />
  </svg>
));

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const SelectClearIcon = React.memo((props: SVGProps<any>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 14 14">
    <path
      fill="#76777B"
      fillRule="evenodd"
      d="M7 1.167A5.828 5.828 0 0 0 1.167 7 5.828 5.828 0 0 0 7 12.833 5.828 5.828 0 0 0 12.833 7 5.828 5.828 0 0 0 7 1.167Zm0 10.5A4.673 4.673 0 0 1 2.333 7 4.673 4.673 0 0 1 7 2.333 4.673 4.673 0 0 1 11.666 7 4.673 4.673 0 0 1 7 11.667Zm0-5.49 2.094-2.094.822.823L7.822 7l2.094 2.094-.822.823L7 7.822 4.906 9.917l-.823-.823L6.177 7 4.083 4.906l.823-.823L7 6.177Z"
      clipRule="evenodd"
      {...props}
    />
  </svg>
));

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const NewIcon = React.memo((props: SVGProps<any>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path
      d="M9.99999 4.16669V15.8334M4.16666 10H15.8333"
      stroke="white"
      strokeWidth="1.67"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    />
  </svg>
));

export const BackIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <path
      d="M19 12H5"
      stroke="#667085"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 19L5 12L12 5"
      stroke="#667085"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
));

export const CloseIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <rect width="24" height="24" fill="white" />
    <path
      d="M19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3Z"
      stroke="#F08019"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9 9L15 15"
      stroke="#F08019"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M15 9L9 15"
      stroke="#F08019"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
));

export const ArrowDropDownIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 30 30"
    fill="none"
    {...props}
  >
    <path d="M8.75 12.5L15 18.75L21.25 12.5H8.75Z" fill="#667085" />
  </svg>
));

export const CheckIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    {...props}
  >
    <path
      d="M13.3346 4L6.0013 11.3333L2.66797 8"
      stroke="#334155"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
));

export const StatusIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    {...props}
  >
    <g clipPath="url(#clip0_474_474)">
      <path
        d="M7.99967 1.33398L10.0597 5.50732L14.6663 6.18065L11.333 9.42732L12.1197 14.014L7.99967 11.8473L3.87967 14.014L4.66634 9.42732L1.33301 6.18065L5.93967 5.50732L7.99967 1.33398Z"
        stroke="#334155"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_474_474">
        <rect width="16" height="16" fill="white" transform="translate(0 0.000488281)" />
      </clipPath>
    </defs>
  </svg>
));

export const CorporateNameIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    {...props}
  >
    <g clipPath="url(#clip0_474_481)">
      <path
        d="M4 14.6671V2.66707C4 2.48707 4 2.30041 4.04667 2.12041C4.08747 1.94083 4.17782 1.77629 4.30745 1.64548C4.43708 1.51467 4.60079 1.42284 4.78 1.38041C4.97333 1.33374 5.82 1.33374 6 1.33374H10.6667C10.8467 1.33374 11.0333 1.33374 11.2133 1.38041C11.3929 1.42121 11.5575 1.51156 11.6883 1.64119C11.8191 1.77082 11.9109 1.93454 11.9533 2.11374C12 2.30041 12 2.48707 12 2.66707V14.6671H4Z"
        stroke="#334155"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M1.33351 9.33382V13.3338C1.33351 14.0672 1.93351 14.6672 2.66685 14.6672H4.00018V8.00049H2.66685C2.48685 8.00049 2.30018 8.00049 2.12018 8.04715C1.94018 8.09382 1.77351 8.18049 1.64018 8.31382C1.51351 8.44049 1.42685 8.60716 1.38018 8.78716C1.34255 8.96682 1.32688 9.15038 1.33351 9.33382Z"
        stroke="#334155"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.88 6.04717C13.7003 6.00954 13.5168 5.99387 13.3333 6.00051H12V14.6672H13.3333C13.687 14.6672 14.0261 14.5267 14.2761 14.2766C14.5262 14.0266 14.6667 13.6875 14.6667 13.3338V7.33384C14.6667 7.14717 14.6667 6.96717 14.62 6.78717C14.5733 6.60717 14.4867 6.44051 14.3533 6.30717C14.2267 6.18051 14.06 6.09384 13.88 6.04717Z"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.66699 4.00049H9.33366"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.66699 6.66724H9.33366"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.66699 9.33374H9.33366"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.66699 12.0005H9.33366"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_474_481">
        <rect width="16" height="16" fill="white" transform="translate(0 0.000488281)" />
      </clipPath>
    </defs>
  </svg>
));

export const SharedCapitalIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    {...props}
  >
    <g clipPath="url(#clip0_474_494)">
      <path
        d="M5.33301 9.33374C7.54215 9.33374 9.33301 7.54288 9.33301 5.33374C9.33301 3.1246 7.54215 1.33374 5.33301 1.33374C3.12387 1.33374 1.33301 3.1246 1.33301 5.33374C1.33301 7.54288 3.12387 9.33374 5.33301 9.33374Z"
        stroke="#334155"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.0602 6.91382C12.6904 7.14877 13.2512 7.53884 13.6907 8.04795C14.1302 8.55706 14.4343 9.16878 14.5747 9.82653C14.7152 10.4843 14.6875 11.1668 14.4943 11.811C14.301 12.4553 13.9485 13.0404 13.4692 13.5122C12.9899 13.9841 12.3994 14.3275 11.7522 14.5106C11.1051 14.6938 10.4222 14.7108 9.76668 14.5601C9.1112 14.4094 8.5043 14.0959 8.00211 13.6485C7.49991 13.2011 7.11864 12.6343 6.89355 12.0005"
        stroke="#334155"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.66699 4.00049H5.33366V6.66715"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.1399 9.25391L11.6066 9.72724L9.72656 11.6072"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_474_494">
        <rect width="16" height="16" fill="white" transform="translate(0 0.000488281)" />
      </clipPath>
    </defs>
  </svg>
));

export const AddressIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    {...props}
  >
    <path
      d="M13.333 2.66724H2.66634C1.92996 2.66724 1.33301 3.26419 1.33301 4.00057V12.0006C1.33301 12.7369 1.92996 13.3339 2.66634 13.3339H13.333C14.0694 13.3339 14.6663 12.7369 14.6663 12.0006V4.00057C14.6663 3.26419 14.0694 2.66724 13.333 2.66724Z"
      stroke="#334155"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6.66699 5.33374H6.66766"
      stroke="#475569"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.33301 5.33374H9.33368"
      stroke="#475569"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M5.33301 8.00049H5.33367"
      stroke="#475569"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8 8.00049H8.00067"
      stroke="#475569"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M4.66699 10.6672H11.3337"
      stroke="#475569"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
));

export const LegalTypeIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    {...props}
  >
    <g clipPath="url(#clip0_474_522)">
      <path
        d="M9.66699 1.3335H4.00033C3.6467 1.3335 3.30756 1.47397 3.05752 1.72402C2.80747 1.97407 2.66699 2.31321 2.66699 2.66683V13.3335C2.66699 13.6871 2.80747 14.0263 3.05752 14.2763C3.30756 14.5264 3.6467 14.6668 4.00033 14.6668H12.0003C12.3539 14.6668 12.6931 14.5264 12.9431 14.2763C13.1932 14.0263 13.3337 13.6871 13.3337 13.3335V5.00016L9.66699 1.3335Z"
        stroke="#334155"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.33301 1.3335V5.3335H13.333"
        stroke="#334155"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.33301 8.66699H6.66634"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.33301 11.3335H6.66634"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.33301 8.66699H10.6663"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.33301 11.3335H10.6663"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_474_522">
        <rect width="16" height="16" fill="white" transform="translate(0 0.000244141)" />
      </clipPath>
    </defs>
  </svg>
));

export const SocialObjectIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    {...props}
  >
    <path
      d="M12.6667 2.00024H3.33333C2.59695 2.00024 2 2.5972 2 3.33358V12.6669C2 13.4033 2.59695 14.0002 3.33333 14.0002H12.6667C13.403 14.0002 14 13.4033 14 12.6669V3.33358C14 2.5972 13.403 2.00024 12.6667 2.00024Z"
      stroke="#334155"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7.33301 2.00024V7.33358L9.33301 5.33358L11.333 7.33358V2.00024"
      stroke="#334155"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
));

export const OwnershipAndManagementIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    {...props}
  >
    <path
      d="M10.6663 14.0002V12.6669C10.6663 11.9597 10.3854 11.2814 9.88529 10.7813C9.3852 10.2812 8.70692 10.0002 7.99967 10.0002H3.99967C3.29243 10.0002 2.61415 10.2812 2.11406 10.7813C1.61396 11.2814 1.33301 11.9597 1.33301 12.6669V14.0002"
      stroke="#334155"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M5.99967 7.33358C7.47243 7.33358 8.66634 6.13967 8.66634 4.66691C8.66634 3.19415 7.47243 2.00024 5.99967 2.00024C4.52692 2.00024 3.33301 3.19415 3.33301 4.66691C3.33301 6.13967 4.52692 7.33358 5.99967 7.33358Z"
      stroke="#334155"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14.667 14.0002V12.6669C14.6666 12.0761 14.4699 11.5021 14.1079 11.0351C13.7459 10.5682 13.2391 10.2346 12.667 10.0869"
      stroke="black"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10.667 2.08691C11.2406 2.23378 11.749 2.56738 12.1121 3.03512C12.4752 3.50286 12.6722 4.07813 12.6722 4.67025C12.6722 5.26236 12.4752 5.83763 12.1121 6.30537C11.749 6.77311 11.2406 7.10671 10.667 7.25358"
      stroke="black"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
));

export const BranchesIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    {...props}
  >
    <g clipPath="url(#clip0_474_586)">
      <path
        d="M10 1.3335H6V5.3335H10V1.3335Z"
        stroke="#334155"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.667 10.667H10.667V14.667H14.667V10.667Z"
        stroke="#334155"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.33301 10.667H1.33301V14.667H5.33301V10.667Z"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.33301 10.6669V8.00024H12.6663V10.6669"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 8.00016V5.3335"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_474_586">
        <rect width="16" height="16" fill="white" transform="translate(0 0.000244141)" />
      </clipPath>
    </defs>
  </svg>
));

export const LicensingIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    {...props}
  >
    <g clipPath="url(#clip0_474_597)">
      <path
        d="M2.66699 4.66683V2.66683C2.66699 2.31321 2.80747 1.97407 3.05752 1.72402C3.30756 1.47397 3.6467 1.3335 4.00033 1.3335H9.66699L13.3337 5.00016V13.3335C13.3337 13.6871 13.1932 14.0263 12.9431 14.2763C12.6931 14.5264 12.3539 14.6668 12.0003 14.6668H8.00033"
        stroke="#334155"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.33301 1.3335V5.3335H13.333"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.33301 11.3335C3.59565 11.3335 3.85572 11.2818 4.09837 11.1813C4.34103 11.0807 4.5615 10.9334 4.74722 10.7477C4.93294 10.562 5.08026 10.3415 5.18077 10.0989C5.28128 9.85621 5.33301 9.59614 5.33301 9.3335C5.33301 9.07085 5.28128 8.81078 5.18077 8.56813C5.08026 8.32548 4.93294 8.105 4.74722 7.91928C4.5615 7.73357 4.34103 7.58625 4.09837 7.48574C3.85572 7.38523 3.59565 7.3335 3.33301 7.3335C2.80257 7.3335 2.29387 7.54421 1.91879 7.91928C1.54372 8.29435 1.33301 8.80306 1.33301 9.3335C1.33301 9.86393 1.54372 10.3726 1.91879 10.7477C2.29387 11.1228 2.80257 11.3335 3.33301 11.3335Z"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.66634 11.0002L5.33301 14.6669L3.33301 14.0002L1.33301 14.6669L1.99967 11.0002"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_474_597">
        <rect width="16" height="16" fill="white" transform="translate(0 0.000244141)" />
      </clipPath>
    </defs>
  </svg>
));

export const ButtonIncludeIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    {...props}
  >
    <path
      d="M14.25 5.25V8.25H5.1225L7.8075 5.5575L6.75 4.5L2.25 9L6.75 13.5L7.8075 12.4425L5.1225 9.75H15.75V5.25H14.25Z"
      fill="#EB6209"
    />
  </svg>
));

export const CheckBoxOnIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <path
      d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12C20 16.42 16.42 20 12 20Z"
      fill="#EB6209"
    />
    <path
      d="M12 17C14.7614 17 17 14.7614 17 12C17 9.23858 14.7614 7 12 7C9.23858 7 7 9.23858 7 12C7 14.7614 9.23858 17 12 17Z"
      fill="#EB6209"
    />
  </svg>
));

export const CheckBoxOffIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <path
      d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12C20 16.42 16.42 20 12 20Z"
      fill="#D0D5DD"
    />
  </svg>
));

export const LicenseIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="17"
    viewBox="0 0 16 17"
    fill="none"
    {...props}
  >
    <g clipPath="url(#clip0_823_2752)">
      <path
        d="M9.6665 2.16992H3.99984C3.64622 2.16992 3.30708 2.3104 3.05703 2.56045C2.80698 2.81049 2.6665 3.14963 2.6665 3.50326V14.1699C2.6665 14.5235 2.80698 14.8627 3.05703 15.1127C3.30708 15.3628 3.64622 15.5033 3.99984 15.5033H11.9998C12.3535 15.5033 12.6926 15.3628 12.9426 15.1127C13.1927 14.8627 13.3332 14.5235 13.3332 14.1699V5.83659L9.6665 2.16992Z"
        stroke="#7D7D7D"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 9.50195C8.53043 9.50195 9.03914 9.29124 9.41421 8.91617C9.78929 8.54109 10 8.03239 10 7.50195C10 6.97152 9.78929 6.46281 9.41421 6.08774C9.03914 5.71267 8.53043 5.50195 8 5.50195C7.46957 5.50195 6.96086 5.71267 6.58579 6.08774C6.21071 6.46281 6 6.97152 6 7.50195C6 8.03239 6.21071 8.54109 6.58579 8.91617C6.96086 9.29124 7.46957 9.50195 8 9.50195Z"
        stroke="#7D7D7D"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.33333 9.16992L10 12.8366L8 12.1699L6 12.8366L6.66667 9.16992"
        stroke="#7D7D7D"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_823_2752">
        <rect width="16" height="16" fill="white" transform="translate(0 0.835938)" />
      </clipPath>
    </defs>
  </svg>
));

export const ArrowLeftIcon = React.memo((props: SVGProps<any>) => (
  <svg width="24px" height="24px" viewBox="-5 0 25 25" version="1.1" {...props}>
    <g id="icons" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
      <g
        id="ui-gambling-website-lined-icnos-casinoshunter"
        transform="translate(-613.000000, -1910.000000)"
        fill="#EB660F"
        fillRule="nonzero"
      >
        <g id="4" transform="translate(50.000000, 1871.000000)">
          <path
            d="M566.453517,39.569249 L577.302459,49.9938158 L577.39261,50.0748802 C577.75534,50.423454 577.968159,50.8870461 578,51.4382227 L577.998135,51.6228229 C577.968159,52.1129539 577.75534,52.576546 577.333675,52.9774469 L577.339095,52.9689832 L566.453517,63.430751 C565.663694,64.1897497 564.399001,64.1897497 563.609178,63.430751 C562.796941,62.650213 562.796941,61.3675924 563.609432,60.5868106 L573.012324,51.5572471 L563.609178,42.4129456 C562.796941,41.6324076 562.796941,40.349787 563.609178,39.569249 C564.399001,38.8102503 565.663694,38.8102503 566.453517,39.569249 Z"
            id="left"
            transform="translate(570.500000, 51.500000) scale(-1, 1) translate(-570.500000, -51.500000) "
          />
        </g>
      </g>
    </g>
  </svg>
));

export const ArrowRightIcon = React.memo((props: SVGProps<any>) => (
  <svg width="24px" height="24px" viewBox="-5 0 25 25" version="1.1" {...props}>
    <g id="icons" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
      <g
        id="ui-gambling-website-lined-icnos-casinoshunter"
        transform="translate(-613.000000, -1910.000000)"
        fill="#EB660F"
        fillRule="nonzero"
      >
        <g id="4" transform="translate(50.000000, 1871.000000)">
          <path
            d="M563.609178,39.569249 L574.455207,49.9938158 L574.545358,50.0748802 C574.908088,50.423454 575.120907,50.8870461 575.152748,51.4382227 L575.150883,51.6228229 C575.120907,52.1129539 574.908088,52.576546 574.486423,52.9774469 L574.491843,52.9689832 L563.609178,63.430751 C562.819355,64.1897497 561.554662,64.1897497 560.764839,63.430751 C559.952602,62.650213 559.952602,61.3675924 560.765093,60.5868106 L570.167985,51.5572471 L560.764839,42.4129456 C559.952602,41.6324076 559.952602,40.349787 560.764839,39.569249 C561.554662,38.8102503 562.819355,38.8102503 563.609178,39.569249 Z"
            id="right"
          />
        </g>
      </g>
    </g>
  </svg>
));

export const SelectedIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    {...props}
  >
    <path
      d="M11.6673 3.5L5.25065 9.91667L2.33398 7"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
));

export const AnchorIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    {...props}
  >
    <g clipPath="url(#clip0_906_13645)">
      <path
        d="M8.33337 10.8333C8.69125 11.3118 9.14784 11.7077 9.67217 11.9941C10.1965 12.2806 10.7763 12.4509 11.3722 12.4936C11.9682 12.5363 12.5664 12.4503 13.1262 12.2415C13.686 12.0327 14.1943 11.7059 14.6167 11.2833L17.1167 8.78335C17.8757 7.9975 18.2957 6.94499 18.2862 5.85251C18.2767 4.76002 17.8385 3.71497 17.066 2.94243C16.2934 2.1699 15.2484 1.7317 14.1559 1.7222C13.0634 1.71271 12.0109 2.13269 11.225 2.89168L9.79171 4.31668"
        stroke="#667085"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.6667 9.16668C11.3088 8.68824 10.8522 8.29236 10.3279 8.0059C9.80359 7.71943 9.22379 7.54908 8.62784 7.5064C8.03188 7.46372 7.43372 7.54971 6.87392 7.75853C6.31412 7.96735 5.80578 8.29412 5.38338 8.71668L2.88338 11.2167C2.12439 12.0025 1.70441 13.055 1.7139 14.1475C1.7234 15.24 2.1616 16.2851 2.93413 17.0576C3.70667 17.8301 4.75172 18.2683 5.84421 18.2778C6.93669 18.2873 7.9892 17.8673 8.77504 17.1083L10.2 15.6833"
        stroke="#667085"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_906_13645">
        <rect width="20" height="20" fill="white" />
      </clipPath>
    </defs>
  </svg>
));

export const IncludeIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    {...props}
  >
    <path
      d="M5.61337 7.07328C5.74338 6.94327 5.89773 6.84014 6.06759 6.76978C6.23745 6.69942 6.41951 6.66321 6.60337 6.66321C6.78723 6.66321 6.96929 6.69942 7.13916 6.76978C7.30902 6.84014 7.46337 6.94327 7.59337 7.07328C7.72338 7.20329 7.82651 7.35763 7.89687 7.5275C7.96723 7.69736 8.00344 7.87942 8.00344 8.06328C8.00344 8.24714 7.96723 8.4292 7.89687 8.59906C7.82651 8.76893 7.72338 8.92327 7.59337 9.05328L3.96671 12.6666L1.33337 13.3333L1.99337 10.6999L5.61337 7.07328Z"
      stroke="#334155"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M1.33337 7.66667V3.33333C1.33337 2.6 1.93337 2 2.66671 2H5.28671C5.50632 2.00114 5.72225 2.0565 5.91531 2.16117C6.10837 2.26585 6.27259 2.41659 6.39337 2.6L6.94004 3.4C7.06082 3.58341 7.22504 3.73415 7.41811 3.83883C7.61117 3.9435 7.8271 3.99886 8.04671 4H13.3334C13.687 4 14.0261 4.14048 14.2762 4.39052C14.5262 4.64057 14.6667 4.97971 14.6667 5.33333V12C14.6667 12.3536 14.5262 12.6928 14.2762 12.9428C14.0261 13.1929 13.687 13.3333 13.3334 13.3333H7.00004"
      stroke="#334155"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
));

export const AlertCircleIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    {...props}
  >
    <g clipPath="url(#clip0_1032_33285)">
      <path
        d="M6 11C8.76142 11 11 8.76142 11 6C11 3.23858 8.76142 1 6 1C3.23858 1 1 3.23858 1 6C1 8.76142 3.23858 11 6 11Z"
        stroke="black"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 4V6"
        stroke="black"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M6 8H6.005" stroke="black" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <defs>
      <clipPath id="clip0_1032_33285">
        <rect width="12" height="12" fill="white" />
      </clipPath>
    </defs>
  </svg>
));

export const TableCheckboxIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    {...props}
  >
    <path
      d="M11.6673 3.5L5.25065 9.91667L2.33398 7"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
));

export const StateRegistrationIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    {...props}
  >
    <path
      d="M2.66663 14.6667H12C12.3536 14.6667 12.6927 14.5262 12.9428 14.2762C13.1928 14.0261 13.3333 13.687 13.3333 13.3333V5.00001L9.66663 1.33334H3.99996C3.64634 1.33334 3.3072 1.47382 3.05715 1.72387C2.8071 1.97392 2.66663 2.31305 2.66663 2.66668V5.33334"
      stroke="#334155"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.33337 1.33334V5.33334H13.3334"
      stroke="#334155"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M2 10H6"
      stroke="#334155"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M4 8V12" stroke="#334155" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
));
export const RefreshIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    {...props}
  >
    <path
      d="M14 1.33331V5.33331H10"
      stroke="#334155"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M2 8.00003C2.00105 6.84224 2.33707 5.70948 2.9675 4.73839C3.59794 3.76729 4.49588 2.99934 5.55301 2.52715C6.61013 2.05497 7.7813 1.89873 8.92524 2.07727C10.0692 2.2558 11.137 2.7615 12 3.53336L14 5.33336"
      stroke="#334155"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M2 14.6667V10.6667H6"
      stroke="#334155"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14 8C13.9989 9.15779 13.6629 10.2905 13.0325 11.2616C12.4021 12.2327 11.5041 13.0007 10.447 13.4729C9.38987 13.9451 8.2187 14.1013 7.07476 13.9228C5.93082 13.7442 4.86297 13.2385 4 12.4667L2 10.6667"
      stroke="#334155"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
));

export const MinusOnIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="15"
    height="14"
    viewBox="0 0 15 14"
    fill="none"
    {...props}
  >
    <path
      d="M11.3789 7.03833L3.62092 6.96117"
      stroke="#F08019"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M7.52441 3L7.50032 11.1666"
      stroke="#F08019"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
));

export const MinusOffIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="15"
    height="14"
    viewBox="0 0 15 14"
    fill="none"
    {...props}
  >
    <g clipPath="url(#clip0_124_2057)">
      <path
        d="M11.3789 7.03833L3.62092 6.96117"
        stroke="#F08019"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_124_2057">
        <rect width="13.3" height="14" fill="white" transform="translate(0.850098)" />
      </clipPath>
    </defs>
  </svg>
));

export const CheckBoxIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="8"
    height="8"
    viewBox="0 0 8 8"
    fill="none"
    {...props}
  >
    <circle cx="4" cy="4" r="3.75" fill="white" stroke="#667085" strokeWidth="0.5" />
  </svg>
));

export const TrailingIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    {...props}
  >
    <path
      d="M4.8 14.25L3.75 13.2L7.95 9L3.75 4.8L4.8 3.75L9 7.95L13.2 3.75L14.25 4.8L10.05 9L14.25 13.2L13.2 14.25L9 10.05L4.8 14.25Z"
      fill="#49454F"
    />
  </svg>
));

export const SettingsIcon = React.memo((props: SVGProps<any>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <path
      d="M12.22 2H11.78C11.2496 2 10.7409 2.21071 10.3658 2.58579C9.99072 2.96086 9.78 3.46957 9.78 4V4.18C9.77964 4.53073 9.68706 4.87519 9.51154 5.17884C9.33602 5.48248 9.08374 5.73464 8.78 5.91L8.35 6.16C8.04596 6.33554 7.70108 6.42795 7.35 6.42795C6.99893 6.42795 6.65404 6.33554 6.35 6.16L6.2 6.08C5.74107 5.81526 5.19584 5.74344 4.684 5.88031C4.17217 6.01717 3.73555 6.35154 3.47 6.81L3.25 7.19C2.98526 7.64893 2.91345 8.19416 3.05031 8.706C3.18717 9.21783 3.52154 9.65445 3.98 9.92L4.13 10.02C4.43228 10.1945 4.68362 10.4451 4.85905 10.7468C5.03448 11.0486 5.1279 11.391 5.13 11.74V12.25C5.1314 12.6024 5.03965 12.949 4.86405 13.2545C4.68844 13.5601 4.43521 13.8138 4.13 13.99L3.98 14.08C3.52154 14.3456 3.18717 14.7822 3.05031 15.294C2.91345 15.8058 2.98526 16.3511 3.25 16.81L3.47 17.19C3.73555 17.6485 4.17217 17.9828 4.684 18.1197C5.19584 18.2566 5.74107 18.1847 6.2 17.92L6.35 17.84C6.65404 17.6645 6.99893 17.5721 7.35 17.5721C7.70108 17.5721 8.04596 17.6645 8.35 17.84L8.78 18.09C9.08374 18.2654 9.33602 18.5175 9.51154 18.8212C9.68706 19.1248 9.77964 19.4693 9.78 19.82V20C9.78 20.5304 9.99072 21.0391 10.3658 21.4142C10.7409 21.7893 11.2496 22 11.78 22H12.22C12.7504 22 13.2591 21.7893 13.6342 21.4142C14.0093 21.0391 14.22 20.5304 14.22 20V19.82C14.2204 19.4693 14.3129 19.1248 14.4885 18.8212C14.664 18.5175 14.9163 18.2654 15.22 18.09L15.65 17.84C15.954 17.6645 16.2989 17.5721 16.65 17.5721C17.0011 17.5721 17.346 17.6645 17.65 17.84L17.8 17.92C18.2589 18.1847 18.8042 18.2566 19.316 18.1197C19.8278 17.9828 20.2645 17.6485 20.53 17.19L20.75 16.8C21.0147 16.3411 21.0866 15.7958 20.9497 15.284C20.8128 14.7722 20.4785 14.3356 20.02 14.07L19.87 13.99C19.5648 13.8138 19.3116 13.5601 19.136 13.2545C18.9604 12.949 18.8686 12.6024 18.87 12.25V11.75C18.8686 11.3976 18.9604 11.051 19.136 10.7455C19.3116 10.4399 19.5648 10.1862 19.87 10.01L20.02 9.92C20.4785 9.65445 20.8128 9.21783 20.9497 8.706C21.0866 8.19416 21.0147 7.64893 20.75 7.19L20.53 6.81C20.2645 6.35154 19.8278 6.01717 19.316 5.88031C18.8042 5.74344 18.2589 5.81526 17.8 6.08L17.65 6.16C17.346 6.33554 17.0011 6.42795 16.65 6.42795C16.2989 6.42795 15.954 6.33554 15.65 6.16L15.22 5.91C14.9163 5.73464 14.664 5.48248 14.4885 5.17884C14.3129 4.87519 14.2204 4.53073 14.22 4.18V4C14.22 3.46957 14.0093 2.96086 13.6342 2.58579C13.2591 2.21071 12.7504 2 12.22 2Z"
      stroke="#F08019"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z"
      stroke="#F08019"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
));

export const SharedIcon = React.memo((props: SVGProps<any>) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M7.15833 11.2583L12.85 14.575M12.8417 5.42496L7.15833 8.74163M17.5 4.16663C17.5 5.54734 16.3807 6.66663 15 6.66663C13.6193 6.66663 12.5 5.54734 12.5 4.16663C12.5 2.78591 13.6193 1.66663 15 1.66663C16.3807 1.66663 17.5 2.78591 17.5 4.16663ZM7.5 9.99996C7.5 11.3807 6.38071 12.5 5 12.5C3.61929 12.5 2.5 11.3807 2.5 9.99996C2.5 8.61925 3.61929 7.49996 5 7.49996C6.38071 7.49996 7.5 8.61925 7.5 9.99996ZM17.5 15.8333C17.5 17.214 16.3807 18.3333 15 18.3333C13.6193 18.3333 12.5 17.214 12.5 15.8333C12.5 14.4526 13.6193 13.3333 15 13.3333C16.3807 13.3333 17.5 14.4526 17.5 15.8333Z"
      stroke="#F08019"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
));

export const Settings2Icon = React.memo((props: SVGProps<any>) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g clipPath="url(#clip0_2002_1067)">
      <path
        d="M10 12.5C11.3808 12.5 12.5 11.3807 12.5 9.99998C12.5 8.61927 11.3808 7.49998 10 7.49998C8.61933 7.49998 7.50004 8.61927 7.50004 9.99998C7.50004 11.3807 8.61933 12.5 10 12.5Z"
        stroke="#1E1E1E"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.1667 12.5C16.0558 12.7513 16.0227 13.0301 16.0717 13.3005C16.1207 13.5708 16.2496 13.8202 16.4417 14.0166L16.4917 14.0666C16.6467 14.2214 16.7696 14.4052 16.8535 14.6076C16.9373 14.8099 16.9805 15.0268 16.9805 15.2458C16.9805 15.4648 16.9373 15.6817 16.8535 15.884C16.7696 16.0864 16.6467 16.2702 16.4917 16.425C16.3369 16.5799 16.1531 16.7029 15.9508 16.7867C15.7484 16.8706 15.5316 16.9138 15.3125 16.9138C15.0935 16.9138 14.8766 16.8706 14.6743 16.7867C14.472 16.7029 14.2882 16.5799 14.1334 16.425L14.0834 16.375C13.887 16.1829 13.6375 16.054 13.3672 16.005C13.0969 15.956 12.8181 15.989 12.5667 16.1C12.3202 16.2056 12.11 16.381 11.962 16.6046C11.8139 16.8282 11.7344 17.0902 11.7334 17.3583V17.5C11.7334 17.942 11.5578 18.3659 11.2452 18.6785C10.9327 18.9911 10.5087 19.1666 10.0667 19.1666C9.62468 19.1666 9.20076 18.9911 8.8882 18.6785C8.57564 18.3659 8.40004 17.942 8.40004 17.5V17.425C8.39359 17.1491 8.30431 16.8816 8.1438 16.6572C7.98329 16.4328 7.75899 16.2619 7.50004 16.1666C7.24869 16.0557 6.96988 16.0226 6.69955 16.0716C6.42922 16.1207 6.17977 16.2495 5.98337 16.4416L5.93337 16.4916C5.77859 16.6466 5.59477 16.7695 5.39244 16.8534C5.19011 16.9373 4.97323 16.9805 4.75421 16.9805C4.53518 16.9805 4.3183 16.9373 4.11597 16.8534C3.91364 16.7695 3.72983 16.6466 3.57504 16.4916C3.42008 16.3369 3.29715 16.153 3.21327 15.9507C3.1294 15.7484 3.08623 15.5315 3.08623 15.3125C3.08623 15.0935 3.1294 14.8766 3.21327 14.6742C3.29715 14.4719 3.42008 14.2881 3.57504 14.1333L3.62504 14.0833C3.81715 13.8869 3.94603 13.6375 3.99504 13.3671C4.04406 13.0968 4.01097 12.818 3.90004 12.5666C3.7944 12.3202 3.619 12.11 3.39543 11.9619C3.17185 11.8138 2.90986 11.7344 2.64171 11.7333H2.50004C2.05801 11.7333 1.63409 11.5577 1.32153 11.2452C1.00897 10.9326 0.833374 10.5087 0.833374 10.0666C0.833374 9.62462 1.00897 9.2007 1.32153 8.88813C1.63409 8.57557 2.05801 8.39998 2.50004 8.39998H2.57504C2.85087 8.39353 3.11838 8.30424 3.34279 8.14374C3.5672 7.98323 3.73814 7.75893 3.83337 7.49998C3.9443 7.24863 3.97739 6.96982 3.92838 6.69949C3.87936 6.42916 3.75049 6.17971 3.55837 5.98331L3.50837 5.93331C3.35341 5.77852 3.23048 5.59471 3.14661 5.39238C3.06273 5.19005 3.01956 4.97317 3.01956 4.75415C3.01956 4.53512 3.06273 4.31824 3.14661 4.11591C3.23048 3.91358 3.35341 3.72977 3.50837 3.57498C3.66316 3.42002 3.84698 3.29709 4.04931 3.21321C4.25164 3.12934 4.46851 3.08617 4.68754 3.08617C4.90657 3.08617 5.12344 3.12934 5.32577 3.21321C5.5281 3.29709 5.71192 3.42002 5.86671 3.57498L5.91671 3.62498C6.11311 3.81709 6.36255 3.94597 6.63288 3.99498C6.90321 4.044 7.18203 4.01091 7.43337 3.89998H7.50004C7.74651 3.79434 7.95672 3.61894 8.10478 3.39537C8.25285 3.17179 8.3323 2.9098 8.33337 2.64165V2.49998C8.33337 2.05795 8.50897 1.63403 8.82153 1.32147C9.13409 1.00891 9.55801 0.833313 10 0.833313C10.4421 0.833313 10.866 1.00891 11.1786 1.32147C11.4911 1.63403 11.6667 2.05795 11.6667 2.49998V2.57498C11.6678 2.84313 11.7472 3.10513 11.8953 3.3287C12.0434 3.55228 12.2536 3.72768 12.5 3.83331C12.7514 3.94424 13.0302 3.97733 13.3005 3.92832C13.5709 3.8793 13.8203 3.75043 14.0167 3.55831L14.0667 3.50831C14.2215 3.35335 14.4053 3.23042 14.6076 3.14655C14.81 3.06267 15.0268 3.0195 15.2459 3.0195C15.4649 3.0195 15.6818 3.06267 15.8841 3.14655C16.0864 3.23042 16.2702 3.35335 16.425 3.50831C16.58 3.6631 16.7029 3.84692 16.7868 4.04925C16.8707 4.25158 16.9139 4.46845 16.9139 4.68748C16.9139 4.90651 16.8707 5.12338 16.7868 5.32571C16.7029 5.52804 16.58 5.71186 16.425 5.86665L16.375 5.91665C16.1829 6.11304 16.0541 6.36249 16.005 6.63282C15.956 6.90315 15.9891 7.18197 16.1 7.43331V7.49998C16.2057 7.74645 16.3811 7.95666 16.6047 8.10472C16.8282 8.25279 17.0902 8.33224 17.3584 8.33331H17.5C17.9421 8.33331 18.366 8.50891 18.6786 8.82147C18.9911 9.13403 19.1667 9.55795 19.1667 9.99998C19.1667 10.442 18.9911 10.8659 18.6786 11.1785C18.366 11.4911 17.9421 11.6666 17.5 11.6666H17.425C17.1569 11.6677 16.8949 11.7472 16.6713 11.8952C16.4477 12.0433 16.2723 12.2535 16.1667 12.5Z"
        stroke="#1E1E1E"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_2002_1067">
        <rect width="20" height="20" fill="white" />
      </clipPath>
    </defs>
  </svg>
));
