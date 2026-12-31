import { Text } from "react-email";
import { DandoLayout } from "./dando.layout";

export type WelcomeTemplateProps = { address: string };

export default function WelcomeTemplate({
	address,
}: WelcomeTemplateProps): React.ReactElement {
	return (
		<DandoLayout preview="Welcome to Dando!">
			<Text className="text-center text-3xl">Welcome to Dando!</Text>
			<Text className="text-center">
				You can now sign in with this email address
			</Text>
			<Text className="text-center text-xl break-all">{address}</Text>
			<Text className="text-center">
				You will receive a code each time, so you do not need a password
			</Text>
		</DandoLayout>
	);
}

WelcomeTemplate.PreviewProps = {
	address: "email@example.com",
};
