export default function Footer() {
    return (
        <footer className="h-10 bg-white border-t flex items-center justify-center text-sm text-gray-500">
            © {new Date().getFullYear()} IHK Pre-Order Apps
        </footer>
    );
}