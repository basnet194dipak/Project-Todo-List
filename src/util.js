import { Project } from "./project";
import { Project_list } from "./project_list";
import { save_data, load_data } from "./save.js";

let project_list = load_data();

function persist() {
  save_data(project_list);
}

// add project to project_list
function add_projects(project_name) {
  let project = new Project(project_name);
  project_list.add_project(project);
  persist();
}

function delete_projects(project_idx) {
  project_list.delete_project(project_idx);
  persist();
}

// add todo to project
function add_todo(
  project_idx,
  title,
  description,
  dueDate,
  priority,
  notes,
  checklist,
) {
  // access the project and add todo

  console.log("Check todos");
  console.log(project_idx);
  // console.log(project_list.project_list[project_idx].name )
  project_list.project_list[project_idx].add_todo(
    // project_idx,
    title,
    description,
    dueDate,
    priority,
    notes,
    checklist,
  );
  persist();
}

// delete todo to project

function delete_todo(project_idx, todo_idx) {
  project_list.project_list[project_idx].delete_todo(todo_idx);
  persist();
}

export {
  add_projects,
  delete_projects,
  add_todo,
  delete_todo,
  project_list,
  persist,
};
