'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function NotFound() {
    const router = useRouter();

    useEffect(() => {
        // 0.3 saniyə sonra ana səhifəyə yönləndir
        const timeout = setTimeout(() => {
            router.push('/');
        }, 300);

        return () => clearTimeout(timeout);
    }, [router]);
    return <div className="min-h-screen bg-white" />;
}
