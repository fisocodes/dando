import { Body, Head, Html, Img, Preview, Tailwind, Text } from "react-email";

type Props = { code: string; ttlMinutes: number };

export default function OtpTemplate({ code, ttlMinutes }: Props) {
	return (
		<Html>
			<Tailwind>
				<Head />
				<Body>
					<Preview>Your Dando sign-in code</Preview>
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
						<Text className="text-center">Your sign-in code is</Text>
						<Text className="text-5xl text-center tracking-widest p-5">
							{code}
						</Text>
						<Text className="text-center">{`Your code expires in ${ttlMinutes} minutes. If you didn't request this, ignore this email.`}</Text>
					</div>
				</Body>
			</Tailwind>
		</Html>
	);
}

OtpTemplate.PreviewProps = { code: "ABCDEF", ttlMinutes: 10 } satisfies Props;
