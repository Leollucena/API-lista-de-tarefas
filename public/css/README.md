# 📁 Estrutura de CSS Componentizada

## 📂 Organização dos Arquivos

```
public/
├── css/
│   ├── main.css                    # Arquivo principal (importa todos)
│   ├── variables.css               # Variáveis CSS (cores, spacing, etc)
│   ├── reset.css                   # Reset e estilos base
│   │
│   ├── components/                 # Componentes individuais
│   │   ├── header.css             # Cabeçalho da página
│   │   ├── form.css               # Formulário de adicionar tarefa
│   │   ├── buttons.css            # Todos os botões
│   │   ├── stats.css              # Cards de estatísticas
│   │   ├── tasks.css              # Lista e itens de tarefas
│   │   ├── empty-state.css        # Estado vazio
│   │   └── toast.css              # Notificações toast
│   │
│   └── responsive/                 # Estilos responsivos
│       ├── mobile.css             # Tablets, smartphones e telas pequenas
│       └── landscape.css          # Modo paisagem
│
├── index.html
├── app.js
└── style.css (antigo - pode ser removido)
```

## 🎯 Vantagens desta Estrutura

### ✅ Organização
- Cada componente tem seu próprio arquivo
- Fácil de encontrar e editar estilos específicos
- Código mais limpo e legível

### ✅ Manutenibilidade
- Alterações em um componente não afetam outros
- Fácil de adicionar novos componentes
- Debugging mais rápido

### ✅ Reutilização
- Componentes podem ser facilmente copiados para outros projetos
- Variáveis centralizadas facilitam mudanças globais

### ✅ Performance
- CSS modular permite carregamento otimizado
- Possibilidade de carregar apenas componentes necessários

### ✅ Responsividade Separada
- Estilos mobile em arquivo dedicado
- Fácil de ajustar breakpoints
- Código responsivo não polui componentes principais

## 📝 Como Funciona

O arquivo `main.css` importa todos os outros arquivos na ordem correta:

1. **Variáveis** - Define cores, espaçamentos, etc
2. **Reset** - Normaliza estilos base
3. **Componentes** - Cada componente visual
4. **Responsivo** - Ajustes para diferentes telas

## 🔧 Como Usar

Para adicionar um novo componente:

1. Crie um arquivo em `css/components/nome-componente.css`
2. Adicione `@import './components/nome-componente.css';` no `main.css`
3. Use as variáveis do `variables.css` para consistência

## 💡 Exemplo de Edição

### Para mudar a cor principal:
Edite apenas `css/variables.css`:
```css
--primary: #6366f1;  /* Mude aqui */
```

### Para ajustar o header em mobile:
Edite `css/responsive/mobile.css`:
```css
@media (max-width: 640px) {
    .header h1 {
        font-size: 1.75rem;
    }
}
```

### Para modificar cards de estatísticas:
Edite apenas `css/components/stats.css`

## 🚀 Próximos Passos (Opcional)

- Adicionar pré-processador (SASS/LESS)
- Minificar CSS para produção
- Usar CSS Modules ou CSS-in-JS
- Implementar temas (claro/escuro)
