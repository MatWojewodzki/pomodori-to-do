mod db;
pub mod error;
pub mod ordering;
pub mod settings;
pub mod task;
pub mod todo;
pub mod todo_list;

use crate::error::{AppError, StartupError};
use crate::settings::repository::sqlite::SettingsRepositorySqlite;
use crate::settings::service::SettingsService;
use crate::task::repository::sqlite::TaskRepositorySqlite;
use crate::task::service::TaskService;
use crate::todo::repository::sqlite::TodoRepositorySqlite;
use crate::todo::service::TodoService;
use crate::todo_list::repository::sqlite::TodoListRepositorySqlite;
use crate::todo_list::service::TodoListService;
use std::path::PathBuf;
use std::sync::Arc;
use tauri::Manager;

fn setup_app_dir(app: &tauri::App) -> Result<PathBuf, StartupError> {
    let app_dir = app.path().app_data_dir().unwrap();
    std::fs::create_dir_all(&app_dir)?;
    Ok(app_dir)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() -> Result<(), AppError> {
    tauri::Builder::default()
        .plugin(tauri_plugin_os::init())
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_opener::init())
        .setup(|app| {
            let app_dir = setup_app_dir(app)?;

            // setup database
            let db_uri = db::get_db_uri(app_dir);
            println!("db uri: {}", db_uri);
            let pools = tauri::async_runtime::block_on(db::create_pool(&db_uri))?;

            // setup repositories
            let todo_list_repository = Arc::new(TodoListRepositorySqlite::new(pools.clone()));
            let todo_repository = Arc::new(TodoRepositorySqlite::new(pools.clone()));
            let task_repository = Arc::new(TaskRepositorySqlite::new(pools.clone()));
            let settings_repository = Arc::new(SettingsRepositorySqlite::new(pools));
            tauri::async_runtime::block_on(settings_repository.initialize())?;

            // setup services
            let todo_list_service = TodoListService::new(todo_list_repository);
            let todo_service = TodoService::new(todo_repository);
            let task_service = TaskService::new(task_repository);
            let settings_service = SettingsService::new(settings_repository);

            app.manage(todo_list_service);
            app.manage(todo_service);
            app.manage(task_service);
            app.manage(settings_service);

            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            todo_list::command::get_todo_lists,
            todo_list::command::create_todo_list,
            todo_list::command::move_todo_list,
            todo_list::command::delete_todo_list,
            todo_list::command::update_todo_list,
            todo::command::get_todos,
            todo::command::create_todo,
            todo::command::delete_todo,
            todo::command::set_completed,
            todo::command::move_todo,
            task::command::get_tasks,
            task::command::create_task,
            task::command::update_task,
            task::command::delete_task,
            task::command::increment_pomodoro_completed,
            task::command::set_task_completed,
            task::command::move_task,
            settings::command::get_settings,
            settings::command::set_settings,
            settings::command::get_default_settings,
        ])
        .run(tauri::generate_context!())
        .map_err(|err| StartupError::Other(err.to_string()))?;
    Ok(())
}
