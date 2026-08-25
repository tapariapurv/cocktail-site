import { useState } from "react";

const DemoNotice = () => {
    const [visible, setVisible] = useState(true);

    if (!visible) return null;

    return (
        <div className="fixed inset-x-0 top-0 z-[999] flex justify-center px-4 pt-4">
            <div className="flex w-full max-w-2xl items-center gap-4 rounded-full border border-yellow/40 bg-black/90 px-6 py-3 text-white shadow-lg backdrop-blur-sm">
                <p className="flex-1 text-sm md:text-base">
                    This site is a coding demo built by{" "}
                    <span className="font-semibold text-yellow">Purv Taparia</span> to
                    showcase front-end development skills.{" "}
                    <a
                        href="https://tapariapurv.github.io"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold underline text-yellow hover:opacity-80"
                    >
                        View more of my work
                    </a>
                </p>

                <button
                    onClick={() => setVisible(false)}
                    aria-label="Dismiss"
                    className="shrink-0 cursor-pointer rounded-full border border-white/30 px-3 py-1 text-xs md:text-sm hover:bg-white hover:text-black transition-colors"
                >
                    Dismiss
                </button>
            </div>
        </div>
    );
};

export default DemoNotice;
