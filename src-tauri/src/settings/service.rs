use crate::error::ServiceError;
use crate::settings::domain::Settings;
use crate::settings::repository::SettingsRepository;
use std::sync::Arc;

pub struct SettingsService {
    settings_repository: Arc<dyn SettingsRepository>,
}

impl SettingsService {
    pub fn new(task_repository: Arc<dyn SettingsRepository>) -> Self {
        Self {
            settings_repository: task_repository,
        }
    }

    pub async fn get_settings(&self) -> Result<Settings, ServiceError> {
        Ok(self.settings_repository.get_settings().await?)
    }

    pub async fn set_settings(
        &self,
        work_duration: u32,
        short_break_duration: u32,
        long_break_duration: u32,
        pomodori_between_long_breaks: u32,
        notifications_enabled: bool,
        auto_switch_active_task: bool,
        timer_skipping_enabled: bool,
        timer_auto_start_enabled: bool,
    ) -> Result<(), ServiceError> {
        let settings = Settings {
            work_duration,
            short_break_duration,
            long_break_duration,
            pomodori_between_long_breaks,
            notifications_enabled,
            auto_switch_active_task,
            timer_skipping_enabled,
            timer_auto_start_enabled,
        };
        self.settings_repository.set_settings(settings).await?;
        Ok(())
    }

    pub async fn get_default_settings(&self) -> Result<Settings, ServiceError> {
        Ok(Settings::default())
    }
}
