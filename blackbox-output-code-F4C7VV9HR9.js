document.getElementById('revealBtn').addEventListener('click', function() {
    const question = document.getElementById('question');
    question.classList.remove('hidden');
    question.style.animation = 'fadeIn 1s ease-in-out';
});

const style = document.createElement('style');
style.textContent = `
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}
`;
document.head.appendChild(style);