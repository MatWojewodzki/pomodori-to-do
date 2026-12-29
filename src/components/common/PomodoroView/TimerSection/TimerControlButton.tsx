import classNames from 'classnames'

export type TimerControlButtonProps = {
  running: boolean
  paused: boolean
  secondsLeft: number
  onClick: () => void
}

function TimerControlButton(props: TimerControlButtonProps) {
  return (
    <button
      className={classNames(
        'w-48 py-4 font-bold text-3xl cursor-pointer rounded-lg bg-white text-black',
        'hover:bg-neutral-200 active:bg-neutral-200',
        'focus:outline-none focus-visible:bg-neutral-200'
      )}
      onClick={props.onClick}
    >
      {props.running
        ? props.paused
          ? 'Resume'
          : 'Pause'
        : props.secondsLeft === 0
          ? 'Reset'
          : 'Start'}
    </button>
  )
}

export default TimerControlButton
