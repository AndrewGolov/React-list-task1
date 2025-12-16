import styles from './App.module.css';
import { useState } from 'react';

export default function App() {
	const [value, setValue] = useState('');
	const [list, setList] = useState([]);
	const [errorText, setErrorText] = useState('');
	const [isValueVaild, setValueValid] = useState(false);

	const onInputButtonClick = () => {
		const promptValue = prompt('Введите текст');
		if (promptValue.length < 3) {
			setValue('');
			setErrorText('Длина текста меньше трех сиомволов');
			setValueValid(false);
		} else {
			setErrorText('');
			setValue(promptValue);
			setValueValid(true);
		}
	};

	const onAddButtonClick = () => {
		if (isValueVaild) {
			setList((upl) => [...list, { id: Date.now(), value }]);
			setErrorText('');
			setValue('');
			setValueValid(false);
		}
	};

	return (
		<div className={styles.app}>
			<h1 className={styles['page-heading']}>Ввод значения</h1>
			<p className={styles['no-margin-text']}>
				Текущее значение <code></code>: "<output className={styles['current-value']}>{value}</output>"
			</p>
			{errorText !== '' ? (
				<div className={styles.error}>Введенное значение должно содержать минимум 3 символа</div>
			) : null}
			<div className={styles['buttons-container']}>
				<button className={styles.button} onClick={onInputButtonClick}>
					Ввести новое
				</button>
				<button className={styles.button} disabled={!isValueVaild} onClick={onAddButtonClick}>
					Добавить в список
				</button>
			</div>
			<div className={styles['list-container']}>
				<h2 className={styles['list-heading']}>Список:</h2>

				<ul className={styles.list}>
					{' '}
					{list.length === 0 ? (
						<p className={styles['no-margin-text']}>Нет добавленных элементов</p>
					) : (
						list.map((obj) => {
							return (
								<li key={obj.id} className={styles['list-item']}>
									{obj.value} - <span>{new Date(obj.id).toLocaleString()}</span>
								</li>
							);
						})
					)}
				</ul>
			</div>
		</div>
	);
}
