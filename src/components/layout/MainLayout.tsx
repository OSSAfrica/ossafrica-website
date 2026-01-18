import { Outlet } from "@tanstack/react-router";
import Header from "@/components/layout/Header";
import Container from "@/components/primitives/Container";
import Footer from "@/components/layout/Footer";

export default function MainLayout() {
	return (
		<div className="">
			<div className="sticky top-0 z-50 pt-3 pb-3 border-b border-border/10 bg-background">
				<Container>
					<Header />
				</Container>
			</div>
			<main>
				<Outlet />
			</main>
			<Footer />
		</div>
	);
}
