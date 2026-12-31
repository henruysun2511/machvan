'use client';
import { Dialog, type DialogProps } from './dialog';
export function Drawer(props: Omit<DialogProps, 'placement'>) {
  return <Dialog {...props} placement="right" />;
}
