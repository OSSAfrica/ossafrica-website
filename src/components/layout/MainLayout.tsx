import { Outlet } from "@tanstack/react-router";
import Header from "@/components/layout/Header";
import Container from "@/components/primitives/Container";

export default function MainLayout() {
	return (
		<div className="">
			<div className="">
				<Container>
					<Header />
				</Container>
			</div>
			<main>
				<Outlet />
			</main>
		</div>
	);
}
