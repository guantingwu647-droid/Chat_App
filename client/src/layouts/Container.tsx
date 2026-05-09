import type { PropsWithChildren } from 'react';

type Props = PropsWithChildren;

const Container = ({ children }: Props) => {
    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 px-6">
            {children}
        </div>
    );
};

export default Container;
