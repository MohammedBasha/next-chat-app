"use client";
import { useEffect, useState } from "react";
import {
    ResizableHandle,
    ResizablePanel,
    ResizablePanelGroup,
} from "../ui/resizable";
import type { Layout } from "react-resizable-panels";
import { cn } from "@/lib/utils";
import Sidebar from "../Sidebar";
import MessageContainer from "./MessageContainer";
import { User } from "@/db/dummy";
import { useSelectedUser } from "@/store/useSelectedUser";

interface ChatLayoutProps {
    defaultLayout: Layout | undefined;
    users: User[];
}
const ChatLayout = ({
    defaultLayout = { sidebar: 25, chat: 75 },
    users,
}: ChatLayoutProps) => {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const { selectedUser } = useSelectedUser();

    useEffect(() => {
        const checkScreenWidth = () => {
            setIsMobile(window.innerWidth <= 768);
        };

        // Initial check
        checkScreenWidth();

        // Event listener for screen width changes
        window.addEventListener("resize", checkScreenWidth);

        // Cleanup the event listener on component unmount
        return () => {
            window.removeEventListener("resize", checkScreenWidth);
        };
    }, []);

    return (
        <ResizablePanelGroup
            orientation="horizontal"
            defaultLayout={defaultLayout}
            className="h-full items-stretch bg-background rounded-lg"
            onLayoutChanged={(layout) => {
                document.cookie = `react-resizable-panels:layout=${JSON.stringify(layout)};`;
                document.cookie = `react-resizable-panels:collapsed=${layout.sidebar <= 8};`;
            }}
        >
            <ResizablePanel
                id="sidebar"
                collapsedSize="8%"
                collapsible
                minSize={isMobile ? "0%" : "24%"}
                maxSize={isMobile ? "8%" : "30%"}
                onResize={({ asPercentage }) => setIsCollapsed(asPercentage <= 8)}
                className={cn(
                    isCollapsed &&
                        "transition-all duration-300 ease-in-out",
                )}
            >
                <Sidebar isCollapsed={isCollapsed} users={users} />
            </ResizablePanel>

            <ResizableHandle withHandle />

            <ResizablePanel id="chat" minSize="30%">
                {!selectedUser && (
                    <div className="flex justify-center items-center h-full w-full px-10">
                        <div className="flex flex-col justify-center items-center gap-4">
                            <img
                                src="/logo.png"
                                alt="Logo"
                                className="w-full md:w-2/3 lg:w-1/2"
                            />
                            <p className="text-muted-foreground text-center">
                                Click on a chat to view the messages
                            </p>
                        </div>
                    </div>
                )}
                {selectedUser && <MessageContainer />}
            </ResizablePanel>
        </ResizablePanelGroup>
    );
};
export default ChatLayout;
