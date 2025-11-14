import { useState } from 'react';

import { Plus, Trash2, Check } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import './App.css';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export const App = () => {
  // Estado para la lista de tareas almacenada en un arreglo
  const [todos, setTodos] = useState<Todo[]>([]);
  // Estado para la cadena de texto del input
  const [inputValue, setInputValue] = useState('');

  // Maneja logica del boton de agregar Tarea
  const addTodo = () => {
    // Si no se ha escrito nada en el input, no se agrega nada
    if(inputValue.length === 0) return;

    // Este objeto se debe de insertar en nuestro arreglo de todos
    const newTodo: Todo = {
      id: Date.now(),
      text: inputValue.trim(),   // el trim es para remover espacios del valor proporcionado en el input
      completed: false,
    }

    // El objeto de arriba se va a insertar en el arreglo de todos 
    setTodos([...todos, newTodo]);
    // setTodos((prev) => [...prev, newTodo]);
    // Limpiamos el input al agregar una tarea y dar click en el boton del plus o suma
    setInputValue('');
  };

  // Manejar la logica del checkbox (casilla de selección)
  const toggleTodo = (id: number) => {
    // Se itera el arreglo todos 
    const updatedTodos = todos.map(todo => {
      // si el todo que itero es igual al todo que recibo
      if(todo.id === id) {
        // Agregar el valor opuesto que tenga actualmente
        return {...todo, completed: !todo.completed}
      }
      // En caso de que no, regresa el elemento sin modificar.
      return todo;
    });
    // Actualizar el estado para reflejar los cambios en la interfaz
    setTodos(updatedTodos);
  };

  // Maneja logica para eliminar una tarea (todo)
  const deleteTodo = (id: number) => {
    const updatedTodos = todos.filter(todo => todo.id != id)
    setTodos(updatedTodos);
  };

  // Maneja el evento de detectar la tecla enter
  const handleKeyPress = (e: React.KeyboardEvent) => {
    console.log({ key: e.key });
    // Si la tecla que se presionó fue un 'Enter'
    if(e.key === 'Enter') {
      // Se agregará un addTodo
      addTodo();
    }

  };

  const completedCount = todos.filter((todo) => todo.completed).length;
  const totalCount = todos.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-cyan-100 p-4">
      {/* Titulo principal */}
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">
            To-do List
          </h1>
          <p className="text-slate-600">
            ¡Keep your tasks organized and get them done!
          </p>
        </div>

        {/* Card donde esta el input  y boton + */}
        <Card className="mb-6 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex gap-2">
              {/* Input para escribir las tareas */}
              <Input
                placeholder="Add a new task..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyPress}
                className="flex-1 border-slate-100 focus:border-slate-100 focus:ring-slate-100"
              />
              {/* button del + para agregar tareas */}
              <Button onClick={addTodo} className="bg-slate-800 hover:bg-slate-700 text-white px-4">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Para mostrar barra de carga */}
        {totalCount > 0 && (
          <Card className="mb-6 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-semibold text-slate-700">
                Progreso
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex items-center justify-between text-sm text-slate-600 mb-2">
                <span>
                  {completedCount} de {totalCount} completadas
                </span>
                <span>{Math.round((completedCount / totalCount) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-400 to-blue-500 h-2 rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${(completedCount / totalCount) * 100}%` }}
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Para agregar las tareas */}
        <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-700">
              Tasks
            </CardTitle>
          </CardHeader>
          <CardContent>
            {todos.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 bg-slate-100 rounded-full flex items-center justify-center">
                  <Check className="w-8 h-8 text-slate-400" />
                </div>
                <p className="text-slate-500 text-lg mb-2">There are no tasks</p>
                <p className="text-slate-400 text-sm">
                  Add a task above to get started
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {todos.map((todo) => (
                  <div
                    key={todo.id}
                    className={`flex items-center gap-3 p-3 rounded-lg border transition-all duration-200 ${todo.completed
                        ? 'bg-slate-50 border-slate-200'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm'
                      }`}
                  >
                    {/* Checkbox o casilla de verificacion */}
                    <Checkbox
                      checked={todo.completed}
                      // uso de la funcion toggleTodo
                      onCheckedChange={() => toggleTodo(todo.id)}
                      className="data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500 cursor-pointer"
                    />
                    <span
                      className={`flex-1 transition-all duration-200 ${todo.completed
                          ? 'text-slate-500 line-through'
                          : 'text-slate-800'
                        }`}
                    >
                      {todo.text}
                    </span>
                    {/* Boton eliminar tarea */}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteTodo(todo.id)}
                      className="text-slate-400 hover:text-red-500 hover:bg-red-50 h-8 w-8 p-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};