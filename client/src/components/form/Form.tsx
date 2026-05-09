type Props = {
    children: React.ReactNode;
    onSubmit?: (e: React.SubmitEvent<HTMLFormElement>) => void;
};

const Form = ({ children, onSubmit }: Props) => {
    return (
        <form
            className="w-70 md:w-100 px-8 py-16 rounded space-y-10 shadow-2xl bg-amber-50"
            onSubmit={onSubmit}
        >
            {children}
        </form>
    );
};

const Head = ({ children }: Props) => {
    return (
        <div className="flex flex-col gap-4 pb-4 border-b-2 border-neutral-300 text-center">
            {children}
        </div>
    );
};

const Content = ({ children }: Props) => {
    return <div className="flex flex-col gap-4">{children}</div>;
};

const Footer = ({ children }: Props) => {
    return <div className="flex flex-col gap-4">{children}</div>;
};

Form.Content = Content;
Form.Head = Head;
Form.Footer = Footer;

export default Form;
