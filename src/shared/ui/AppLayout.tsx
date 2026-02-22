import { Outlet } from "react-router-dom";
import { AppHeader } from "./AppHeader";
import { AppSidebar } from "./AppSidebar";
import { useEffect, useState } from "react";


export const AppLayout = () => {
    const [isCollapsed, setIsCollapsed] = useState(() => window.innerWidth < 900);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 900);
    useEffect(() => {
        const handleResize = () => {
            const mobile = window.innerWidth < 900;
            setIsMobile(mobile);

            if (mobile) {
                setIsCollapsed(true);
            }
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setIsCollapsed(true);
            }
        };

        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, []);

    return (
        <div className={`app-layout ${isCollapsed ? "is-collapsed" : ""} ${isMobile ? "is-mobile" : ""}`}>
            <AppHeader
                isCollapsed={isCollapsed}
                onToggleSidebar={() => setIsCollapsed((prev) => !prev)}
            />

            <div className="app-body">
                {isMobile && !isCollapsed && (
                    <div className="app-backdrop" onClick={() => setIsCollapsed(true)} />
                )}

                <AppSidebar
                    isCollapsed={isCollapsed}
                    onCollapse={() => setIsCollapsed(true)}
                />

                <main className="app-content">
                    <div className="app-content__inner"><Outlet /></div>
                </main>
            </div>
        </div>
    );
};
