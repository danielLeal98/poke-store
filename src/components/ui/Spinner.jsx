import styled, { keyframes } from 'styled-components';

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

export const Spinner = styled.div`
  width: 11em;
  height: 11em;
  margin: 50px auto;
  border-radius: 50%;
  background: linear-gradient(
    to right,
    ${(props) => props.$accent} 10%,
    rgba(255, 255, 255, 0) 42%
  );
  position: relative;
  animation: ${spin} 1.4s infinite linear;

  &::before {
    content: '';
    width: 50%;
    height: 50%;
    background: ${(props) => props.$accent};
    border-radius: 100% 0 0 0;
    position: absolute;
    top: 0;
    left: 0;
  }

  &::after {
    content: '';
    background: white;
    width: 75%;
    height: 75%;
    border-radius: 50%;
    margin: auto;
    position: absolute;
    inset: 0;
  }
`;
