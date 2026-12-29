import React from 'react'
import classNames from 'classnames'

type DangerDialogButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>

function DangerDialogButton(props: DangerDialogButtonProps) {
  return (
    <button
      className={classNames(
        'px-4 py-1 text-sm rounded-sm border-2 cursor-pointer',
        'border-red-200 text-red-200 focus:outline-none',
        'hover:border-red-400 hover:bg-red-400 hover:text-black',
        'focus-visible:border-red-400 focus-visible:bg-red-400 focus-visible:text-black',
        'active:border-red-400 active:bg-red-400 active:text-black'
      )}
      {...props}
    >
      {props.children}
    </button>
  )
}

export default DangerDialogButton
