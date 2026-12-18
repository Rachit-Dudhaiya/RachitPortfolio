/*
 * From Uiverse.io by alexmaracinaru - https://uiverse.io/alexmaracinaru/perfect-panda-77
 * MIT License, Copyright (c) alexmaracinaru (Alex Maracinaru)
 */

import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

export interface ContactCtaButtonProps {
  to?: string;
  label?: string;
  className?: string;
}

export const ContactCtaButton: React.FC<ContactCtaButtonProps> = ({
  to = '/contact',
  label = 'Contact Me',
  className = '',
}) => {
  return (
    <StyledLink to={to} className={className}>
      <span>{label}</span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 74 74"
        height="22"
        width="22"
        aria-hidden="true"
      >
        <circle strokeWidth="4" stroke="currentColor" r="35" cy="37" cx="37" />
        <path
          fill="currentColor"
          d="M25 35.5C24.1716 35.5 23.5 36.1716 23.5 37C23.5 37.8284 24.1716 38.5 25 38.5V35.5ZM49.0607 38.0607C49.6464 37.4749 49.6464 36.5251 49.0607 35.9393L39.5147 26.3934C38.9289 25.8076 37.9792 25.8076 37.3934 26.3934C36.8076 26.9792 36.8076 27.9289 37.3934 28.5147L45.8787 37L37.3934 45.4853C36.8076 46.0711 36.8076 47.0208 37.3934 47.6066C37.9792 48.1924 38.9289 48.1924 39.5147 47.6066L49.0607 38.0607ZM25 38.5L48 38.5V35.5L25 35.5V38.5Z"
        />
      </svg>
    </StyledLink>
  );
};

const StyledLink = styled(Link)`
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s;
  min-height: 42px;
  padding: 0 20px;
  border-radius: 100px;
  background: var(--ink);
  color: var(--paper);
  border: 1px solid var(--ink);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  text-decoration: none;

  &:hover {
    background: var(--btn-hover, #2f2d29);
    color: var(--paper);
  }

  & > svg {
    width: 22px;
    height: 22px;
    margin-left: 8px;
    transition: transform 0.3s ease-in-out;
  }

  &:hover svg {
    transform: translateX(5px);
  }

  &:active {
    transform: scale(0.95);
  }
`;

export default ContactCtaButton;
