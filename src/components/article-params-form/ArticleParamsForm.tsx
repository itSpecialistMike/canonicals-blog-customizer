import { ArrowButton } from '../arrow-button';

import styles from './ArticleParamsForm.module.scss';
import { useState } from 'react';
import { Select } from 'components/select';
import { Button } from 'components/button';
import { RadioGroup } from 'components/radio-group';
import { Separator } from 'components/separator';
import {
	ArticleStateType,
	backgroundColors,
	contentWidthArr,
	defaultArticleState,
	fontColors,
	fontFamilyOptions,
	fontSizeOptions,
} from '../../constants/articleProps';

export interface FormProps {
	articleState: ArticleStateType;
	setArticleState: React.Dispatch<React.SetStateAction<ArticleStateType>>;
}

export const ArticleParamsForm = (props: FormProps) => {
	const [opened, setOpened] = useState(false);
	const [formState, setFormState] = useState(defaultArticleState);

	const sideBarToggle = (): void => {
		setOpened(!opened);
	};

	const onSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		props.setArticleState(formState);
	};

	const onReset = (): void => {
		setFormState(defaultArticleState);
	};

	return (
		<>
			<ArrowButton onClick={sideBarToggle} opened={opened} />
			<aside
				className={`${styles.container} ${
					opened ? styles.container_open : ''
				}`}>
				<form className={styles.form} onSubmit={onSubmit} onReset={onReset}>
					<h2 className={styles.title}>ЗАДАЙТЕ ПАРАМЕТРЫ</h2>
					<Select
						selected={formState.fontFamilyOption}
						onChange={(selected) =>
							setFormState((prev) => ({
								...prev,
								fontFamilyOption: selected,
							}))
						}
						options={fontFamilyOptions}
						title='Выберете шрифт'
					/>
					<RadioGroup
						selected={formState.fontSizeOption}
						name='radio'
						onChange={(selected) =>
							setFormState((prev) => ({
								...prev,
								fontSizeOption: selected,
							}))
						}
						options={fontSizeOptions}
						title='Размер шрифта'
					/>
					<Select
						selected={formState.fontColor}
						onChange={(selected) =>
							setFormState((prev) => ({
								...prev,
								fontColor: selected,
							}))
						}
						options={fontColors}
						title='Цвет шрифта'
					/>

					<Separator />

					<Select
						selected={formState.backgroundColor}
						onChange={(selected) =>
							setFormState((prev) => ({
								...prev,
								backgroundColor: selected,
							}))
						}
						options={backgroundColors}
						title='Цвет фона'
					/>

					<Select
						selected={formState.contentWidth}
						onChange={(selected) =>
							setFormState((prev) => ({
								...prev,
								contentWidth: selected,
							}))
						}
						options={contentWidthArr}
						title='Ширина контента'
					/>

					<div className={styles.bottomContainer}>
						<Button title='Сбросить' type='reset' />
						<Button title='Применить' type='submit'/>
					</div>
				</form>
			</aside>
		</>
	);
};
