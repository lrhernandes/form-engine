import Nav from "@/app/components/common/nav"

export default function PublicLayout ({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Nav />
            {children}
        </>
    )
}