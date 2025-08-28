"use client"; 
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation"; 
import { auth } from "../../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

export default function HomePage() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      if (u) {
        setUser(u);
      } else {
        router.push("/");  
      }
    });
    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");  
  };

  return (
    <div style={{ textAlign: "center", marginTop: 50 }}>
      {user && <h1>Hey, {user.displayName || user.email}! You’re successfully logged in.</h1>}
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
