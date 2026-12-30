import { Body, Head, Html, Img, Preview, Tailwind } from "react-email";

type DandoLayoutProps = {
	children: React.ReactNode;
	preview: string;
};

export function DandoLayout({
	children,
	preview,
}: DandoLayoutProps): React.ReactElement {
	return (
		<Html>
			<Tailwind>
				<Head />
				<Body>
					<Preview>{preview}</Preview>
					<div className="rounded-4xl bg-[#f3f0ff] text-[#3b3b3b] pb-10">
						<div className="text-center bg-linear-to-r from-[#228be6] to-[#be4bdb] p-10 rounded-4xl">
							<Img
								className="mx-auto block"
								src="https://dando-890296289160-us-east-1-an.s3.us-east-1.amazonaws.com/dando_logo_white.png"
								alt="Dando Logo White"
								height="75"
								width="100"
							/>
						</div>
						{children}
					</div>
				</Body>
			</Tailwind>
		</Html>
	);
}
