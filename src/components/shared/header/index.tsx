import { FC } from "react";

export const Header: FC = () => {
  return (
    <header className="bg-primary text-white shadow-md">
      <nav className="container mx-auto px-4 py-4">
        <h1 className="text-2xl font-bold">My React App</h1>
      </nav>
    </header>
  );
};
