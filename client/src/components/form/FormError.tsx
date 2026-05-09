type Props = {
    children: React.ReactNode;
};

const FormError = ({ children }: Props) => {
    return (
        <p data-testid="form-error" className="text-red-500 text-sm">
            {children}
        </p>
    );
};

export default FormError;
