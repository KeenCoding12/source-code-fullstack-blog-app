import { RiCloseLine, RiMenuLine, RiQuillPenLine } from "@remixicon/react";
import { ModeToggle } from "./mode-toggle";
import { Link } from "react-router";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import GoogleIcon from "../assets/google-logo.svg";
import { cn } from "cn";
import { useState } from "react";
import { useAuth } from "@/context/auth-context";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, signInWithGoogle, signOut } = useAuth();
  return (
    <header className="py-2 w-full sticky top-0 left-0 border-b bg-secondary z- z-50">
      <div className="container flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="font-bold text-2xl">
          Inkwell
        </Link>
        {/* mobile menu */}
        <nav className="md:hidden flex items-center gap-3">
          {user ? (
            <div>
              {/* // menu button */}
              <Button onClick={() => setIsOpen(!isOpen)} variant={"outline"}>
                {isOpen ? <RiCloseLine /> : <RiMenuLine />}
              </Button>
              {/* Drop down */}
              <div
                className={cn(
                  "gap-1.5 absolute top-full right-6 bg-gray-100 p-3 rounded-lg border border-gray-300 mt-3 hidden invisible",
                  isOpen ? "grid visible" : "",
                )}
              >
                {/* avatar */}
                <Button variant={"outline"} className="">
                  <Avatar size="sm">
                    <AvatarImage
                      src={user.user_metadata.avatar_url}
                      alt="user profile"
                    />
                    <AvatarFallback>
                      {user.user_metadata.full_name[0]}
                    </AvatarFallback>
                  </Avatar>
                  <p>{user.user_metadata.full_name}</p>
                </Button>
                <Button asChild size={"lg"}>
                  <Link to={"/create-post"}>
                    <RiQuillPenLine />
                    Write
                  </Link>
                </Button>
                <Button variant={"outline"} onClick={signOut}>
                  Sign out
                </Button>
              </div>
            </div>
          ) : (
            <Button variant={"outline"} size={"lg"} onClick={signInWithGoogle}>
              <img src={GoogleIcon} alt="Google icon" className="size-4" />
              Sign in with google
            </Button>
          )}
          <ModeToggle />
        </nav>
        {/* desktop menu */}
        <nav className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              {/* avatar */}
              <Button variant={"outline"} className="">
                <Avatar size="sm">
                  <AvatarImage
                    src={user.user_metadata.avatar_url}
                    alt="user profile"
                  />
                  <AvatarFallback>
                    {user.user_metadata.full_name[0]}
                  </AvatarFallback>
                </Avatar>
                <p>{user.user_metadata.full_name}</p>
              </Button>
              <Button asChild size={"lg"}>
                <Link to={"/create-post"}>
                  <RiQuillPenLine />
                  Write
                </Link>
              </Button>
              <Button variant={"outline"} onClick={signOut}>
                Sign out
              </Button>
            </>
          ) : (
            <Button variant={"outline"} size={"lg"} onClick={signInWithGoogle}>
              <img src={GoogleIcon} alt="Google icon" className="size-4" />
              Sign in with google
            </Button>
          )}
          <ModeToggle />
        </nav>
      </div>
    </header>
  );
}
