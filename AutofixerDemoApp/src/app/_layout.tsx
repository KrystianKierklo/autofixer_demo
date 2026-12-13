import "i18n";
import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { BottomSheetModalProvider } from "@gorhom/bottom-sheet";

import { ThemeProvider } from "context/ThemeContext";
import { LanguageProvider } from "context/LanguageContext";

export default function RootLayout() {
	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<SafeAreaProvider>
				<ThemeProvider>
					<LanguageProvider>
						<BottomSheetModalProvider>
							<Stack screenOptions={{ headerShown: false }} />
						</BottomSheetModalProvider>
					</LanguageProvider>
				</ThemeProvider>
			</SafeAreaProvider>
		</GestureHandlerRootView>
	);
}
