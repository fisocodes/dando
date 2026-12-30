import { Text } from "react-email";
import { DandoLayout } from "./dando.layout";

type OtpTemplateProps = { code: string; ttlMinutes: number };

export default function OtpTemplate({ code, ttlMinutes }: OtpTemplateProps) {
	return (
		<DandoLayout preview="Your Dando sign-in code">
			<Text className="text-center">Your sign-in code is</Text>
			<Text className="text-5xl text-center tracking-widest p-5">{code}</Text>
			<Text className="text-center">{`Your code expires in ${ttlMinutes} minutes. If you didn't request this, ignore this email.`}</Text>
		</DandoLayout>
	);
}

OtpTemplate.PreviewProps = {
	code: "ABCDEF",
	ttlMinutes: 10,
} satisfies OtpTemplateProps;
