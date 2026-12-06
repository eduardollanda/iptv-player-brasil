import { useState } from 'react';

export function useToast() {
  const [toasts, setToasts] = useState<any[]>([]);
  
  return {
    toast: (props: any) => {
      console.log('Toast:', props);
    },
    toasts,
  };
}
