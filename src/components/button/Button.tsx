import { Text } from 'components/text';

import styles from './Button.module.scss';

export const Button = ({
	title,
	onClick,
	type,
}: {
	title: string;
	onClick?: () => void;
	type?: React.ButtonHTMLAttributes<HTMLButtonElement>['type'];
}) => {

	const submitStyle = `${styles.button} ${styles.button_submit}`
	const resetStyles = `${styles.button} ${styles.button_reset}`

	return (
		<button className={type === 'submit' ? submitStyle: resetStyles} type={type} onClick={onClick}>
			<Text weight={800} uppercase>
				{title}
			</Text>
		</button>
	);
};
