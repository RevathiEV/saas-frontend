"use client";

import { useEffect, useState } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function Settings() {
  const [name, setName] = useState("");
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const storedName = localStorage.getItem("name");
    const storedTheme = localStorage.getItem("theme") || "light";

    if (storedName) setName(storedName);
    setTheme(storedTheme);
    document.documentElement.classList.toggle("dark", storedTheme === "dark");
  }, []);

  function save() {
    localStorage.setItem("name", name);
    localStorage.setItem("theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
    alert("Settings saved");
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Settings</h1>

      <div className="max-w-md space-y-6">
        <div>
          <label className="block text-sm mb-1">Profile Name</label>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <div>
          <label className="block text-sm mb-2">Theme</label>
          <div className="flex gap-3">
            <Button
              variant={theme === "light" ? "primary" : "secondary"}
              onClick={() => setTheme("light")}
            >
              Light
            </Button>
            <Button
              variant={theme === "dark" ? "primary" : "secondary"}
              onClick={() => setTheme("dark")}
            >
              Dark
            </Button>
          </div>
        </div>

        <Button onClick={save}>Save Settings</Button>
      </div>
    </div>
  );
}
