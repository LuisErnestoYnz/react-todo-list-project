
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
// estado actual + una accion. Siempre regresar un nuevo estado. 
const taskReducer = (state: TaskState, action: TaskAction): TaskState => {
  // En el reducer comunmente se usa un switch. La variable de control dera el type TaskAction
  switch(action.type) {
    case 'ADD_TODO': {
      const newTodo: Todo = {
        id: Date.now(),
        text: action.payload.trim(),   // el valor de texto esta en action.payload
        completed: false,
    }
      // Regresaremos el nuevo estado
      return {
        // spread de las properties actuales de nuestro estado. Despues del spread de pone lo que esta cambiando de nuestro estado
        ...state,
        todos: [...state.todos, newTodo],
        length: state.todos.length + 1,
        pending: state.pending + 1
      };
    }
         
    case 'DELETE_TODO': {
      const currentTodos = state.todos.filter(todo => todo.id != action.payload);
      // filter regresa un nuevo arreglo
      return {
        ...state,
        todos: currentTodos,
        length: currentTodos.length,
        completed: currentTodos.filter(todo => todo.completed).length,
        pending: currentTodos.filter(todo => !todo.completed).length,
      }
    }
    
    case 'TOOGLE_TODO': {
      // Se itera el arreglo todos 
      const updatedTodos = state.todos.map(todo => {
      // si el todo que itero es igual al todo que recibo
      if(todo.id === action.payload) {
        // Agregar el valor opuesto que tenga actualmente
        return {...todo, completed: !todo.completed}
      }
      // En caso de que no, regresa el elemento sin modificar.
      return todo;
    });
      return {
        ...state,
        todos: updatedTodos,
        completed: updatedTodos.filter(todo => todo.completed).length,
        pending: updatedTodos.filter(todo => !todo.completed).length,
      }
    }
    default:
      return state;  
  }

    return state;
}