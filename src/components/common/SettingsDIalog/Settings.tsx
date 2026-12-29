import DurationSetting from './DurationSetting.tsx'
import NumberSetting from './NumberSetting.tsx'
import React, { useState } from 'react'
import { Dialog } from 'radix-ui'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import settingsService from '../../../services/tauri/settings.ts'
import SettingsSection from './SettingsSection.tsx'
import SwitchSetting from './SwitchSetting.tsx'
import useSettings, { useDefaultSettings } from '../../../contexts/settings.tsx'
import PrimaryDialogButton from '../dialog/PrimaryDialogButton.tsx'
import SecondaryDialogButton from '../dialog/SecondaryDialogButton.tsx'
import DialogFooter from '../dialog/DialogFooter.tsx'
import DangerDialogButton from '../dialog/DangerDialogButton.tsx'

type SettingsFormProps = {
  closeDialog: () => void
}

function Settings(props: SettingsFormProps) {
  const settings = useSettings()
  const defaultSettings = useDefaultSettings()

  const [workDuration, setWorkDuration] = useState(settings.work_duration)
  const [shortBreakDuration, setShortBreakDuration] = useState(
    settings.short_break_duration
  )
  const [longBreakDuration, setLongBreakDuration] = useState(
    settings.long_break_duration
  )
  const [pomodoriBetweenLongBreaks, setPomodoriBetweenLongBreaks] = useState(
    settings.pomodori_between_long_breaks
  )
  const [notificationsEnabled, setNotificationsEnabled] = useState(
    settings.notifications_enabled
  )
  const [autoSwitchActiveTask, setAutoSwitchActiveTask] = useState(
    settings.auto_switch_active_task
  )
  const [timerSkippingEnabled, setTimerSkippingEnabled] = useState(
    settings.timer_skipping_enabled
  )
  const [timerAutoStartEnabled, setTimerAutoStartEnabled] = useState(
    settings.timer_auto_start_enabled
  )

  const [resetKey, setResetKey] = useState(0)

  function setSettingsToDefault() {
    setWorkDuration(defaultSettings.work_duration)
    setShortBreakDuration(defaultSettings.short_break_duration)
    setLongBreakDuration(defaultSettings.long_break_duration)
    setPomodoriBetweenLongBreaks(defaultSettings.pomodori_between_long_breaks)
    setNotificationsEnabled(defaultSettings.notifications_enabled)
    setAutoSwitchActiveTask(defaultSettings.auto_switch_active_task)
    setTimerSkippingEnabled(defaultSettings.timer_skipping_enabled)
    setTimerAutoStartEnabled(defaultSettings.timer_auto_start_enabled)

    setResetKey((prev) => prev + 1)
  }

  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: settingsService.setSettings,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['settings'] })
      props.closeDialog()
    },
  })

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    mutation.mutate({
      settings: {
        work_duration: workDuration,
        short_break_duration: shortBreakDuration,
        long_break_duration: longBreakDuration,
        pomodori_between_long_breaks: pomodoriBetweenLongBreaks,
        notifications_enabled: notificationsEnabled,
        auto_switch_active_task: autoSwitchActiveTask,
        timer_skipping_enabled: timerSkippingEnabled,
        timer_auto_start_enabled: timerAutoStartEnabled,
      },
    })
  }

  return (
    <form className="grow flex flex-col" onSubmit={handleSubmit}>
      <div className="grow">
        <SettingsSection title="Timer">
          <DurationSetting
            label="Pomodoro duration"
            value={workDuration}
            setValue={setWorkDuration}
            key={`work-duration-${resetKey}`}
          />
          <DurationSetting
            label="Short break duration"
            value={shortBreakDuration}
            setValue={setShortBreakDuration}
            key={`short-break-duration-${resetKey}`}
          />
          <DurationSetting
            label="Long break duration"
            value={longBreakDuration}
            setValue={setLongBreakDuration}
            key={`long-break-duration-${resetKey}`}
          />
          <NumberSetting
            label="Number of pomodoro cycles between long breaks"
            value={pomodoriBetweenLongBreaks}
            setValue={setPomodoriBetweenLongBreaks}
            minValue={1}
          />
          <SwitchSetting
            label="Start next timer automatically"
            value={timerAutoStartEnabled}
            setValue={setTimerAutoStartEnabled}
          />
          <SwitchSetting
            label="Enable timer skipping"
            value={timerSkippingEnabled}
            setValue={setTimerSkippingEnabled}
          />
        </SettingsSection>
        <SettingsSection title="Tasks">
          <SwitchSetting
            label="Automatically switch to the next unfinished task after completing a pomodoro"
            value={autoSwitchActiveTask}
            setValue={setAutoSwitchActiveTask}
          />
        </SettingsSection>
        <SettingsSection title="Notifications">
          <SwitchSetting
            label="Enable notifications"
            value={notificationsEnabled}
            setValue={setNotificationsEnabled}
          />
        </SettingsSection>
      </div>
      <DialogFooter>
        <DangerDialogButton type="button" onClick={setSettingsToDefault}>
          Reset to default
        </DangerDialogButton>
        <Dialog.Close asChild>
          <SecondaryDialogButton type="button">Cancel</SecondaryDialogButton>
        </Dialog.Close>
        <PrimaryDialogButton type="submit">Save</PrimaryDialogButton>
      </DialogFooter>
    </form>
  )
}

export default Settings
