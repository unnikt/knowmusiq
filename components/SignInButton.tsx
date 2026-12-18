"use client";
interface SignInButtonProps {
    title?: string;
}
export default function SignInButton({ title = "Sign In" }: SignInButtonProps) {

    return (
        <button
            onClick={() => {
                window.location.href = "/auth/signin";
            }}
            className="border border-(--primary) bg-(--surface) flex items-center justify-center  p-0 pr-2 m-2 rounded w-fit "
        >
            <span className="material-symbols-outlined">login</span>
            <span className="text-(--primary)"> {title} </span>
        </button>);
}