import { Link } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../shared/tokens';

export default function Restore() {
	return (
		<View style={styles.container}>
			<View>
				<Link href={'/'}>
					<Text>Restore</Text>
				</Link>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		justifyContent: 'center',
		flex: 1,
		padding: 55,
		backgroundColor: Colors.gray,
	},
});
