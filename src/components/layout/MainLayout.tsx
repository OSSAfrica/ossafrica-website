import { Outlet } from "@tanstack/react-router";
import Header from "@/components/layout/Header";
import Container from "@/components/primitives/Container";
import Footer from "@/components/layout/Footer";

export default function MainLayout() {
	return (
		<div className="">
			<div className="bg-background relative z-50 pt-3">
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
