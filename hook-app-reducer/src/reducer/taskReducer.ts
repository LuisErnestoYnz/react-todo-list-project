
interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface TaskState {
    // El estado es un arreglo de todos
    todos: Todo[],
    // Numero de elementos del estado
    length: number,
    completed: number,
    pending: number 
}

// Las actions se definirán con types
// como segundo argumento a cada objeto se recibe el argumento a una accion. 
// Lo que necesitamos para cambiar ese estado. 
// El valor o argumento a una accion se le conoce como payload

export type TaskAction = 
 | { type: 'ADD_TODO', payload: string}       // Para agregar tareas a la lista de todos
 | { type: 'TOOGLE_TODO', payload: number}    // Para marcar el checkbox y desmarcarlo (estado de competado o no)
 | { type: 'DELETE_TODO', payload: number}    // Para eliminar una tarea

// Función Reducer
// Funcion que siempre debe de regresar un estado nuevo.
// Como argumentos recibe: 
// estado actual (state), acción (action) 
// como tipo de retorno de la funcipn taskReducer devuelve un state (del mismo tipo que el state parametro)
// action es lo que recibiremos y que nos servirá para poder determinar un nuevo estado.
// con la act5ion determinaremos un nuevo estado que posteriormente será retornado.
const taskReducer = (state: TaskState, action: TaskAction): TaskState => {

    return state;
}