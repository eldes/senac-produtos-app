'use client';

import { ChangeEvent, useState } from 'react';
import styles from './styles.module.css';

type Props = {
  label: string;
  type: "text" | "email";
  text?: string;
  multiline?: boolean;
  onChange?(texto: string): void;
}

export default function TextField(props: Props) {

  const [texto, setTexto] = useState(props.text);

  function handleInputChange(e: ChangeEvent<HTMLInputElement>) {
    setTexto(e.target.value);
    if (props.onChange) {
      props.onChange(e.target.value);
    }
  }

  function handleTextAreaChange(e: ChangeEvent<HTMLTextAreaElement>) {
    setTexto(e.target.value);
    if (props.onChange) {
      props.onChange(e.target.value);
    }
  }

  return (
    <span className={styles.root}>
      <label>
        <span className={styles.label}>{props.label}:</span>
        {(props.multiline) ? (
          <textarea
            placeholder={props.label}
            value={texto}
            onChange={handleTextAreaChange}
          />
        ) : (
          <input
            type={props.type}
            placeholder={props.label}
            value={texto}
            onChange={handleInputChange}
          />
        )}
      </label>
    </span>
  );
}