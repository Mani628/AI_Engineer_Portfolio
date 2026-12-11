import React, { useEffect, useState } from "react";

export function RoleTypewriter({ roles, reducedMotion }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState(reducedMotion ? roles[0] : "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setText(roles[0]);
      return;
    }

    const current = roles[roleIndex];
    const isFinishedTyping = !deleting && text.length === current.length;
    const delay = isFinishedTyping ? 1500 : deleting ? 45 : 85;

    const timer = setTimeout(() => {
      if (!deleting && text.length < current.length) {
        setText(current.slice(0, text.length + 1));
      } else if (isFinishedTyping) {
        setDeleting(true);
      } else if (deleting && text.length > 0) {
        setText(current.slice(0, text.length - 1));
      } else {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, roleIndex, roles, reducedMotion]);

  return (
    <span className="font-mono text-[#5DCAA5]">
      {text}
      {!reducedMotion && (
        <span className="ml-0.5 inline-block h-5 w-[2px] animate-pulse bg-[#5DCAA5] align-middle" />
      )}
    </span>
  );
}
