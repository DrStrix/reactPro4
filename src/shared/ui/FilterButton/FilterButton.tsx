import type React from "react";
import styles from './FilterButton.module.css'

export function FilterButton(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
	<button
		{...props}
		className={`${styles.filterButton}${props.className ? ` ${props.className}` : ''}`}
	>
		{props.children}
	</button>
  )
}
