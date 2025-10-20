import './style.css'

class Person {
    firstName: string
    lastName: string
    age: number

    constructor(firstName: string, lastName: string, age: number) {
        this.firstName = firstName
        this.lastName = lastName
        this.age = age
    }

    get fullName(): string {
        return `${this.firstName} ${this.lastName}`
    }
}

class AppState {
    private people: Person[] = [
        new Person('John', 'Doe', 30),
        new Person('Jane', 'Smith', 25),
        new Person('Peter', 'Jones', 42),
        new Person('Susan', 'Williams', 35),
        new Person('David', 'Brown', 28),
    ]
    private selectedPersonIndex: number | null = null

    getPeople(): Person[] {
        return this.people
    }

    getSelectedPerson(): Person | null {
        if (this.selectedPersonIndex !== null) {
            return this.people[this.selectedPersonIndex]
        }
        return null
    }

    getSelectedPersonIndex(): number | null {
        return this.selectedPersonIndex
    }

    setSelectedPerson(index: number): void {
        this.selectedPersonIndex = index
    }

    updateSelectedPerson(
        firstName: string,
        lastName: string,
        age: number
    ): void {
        if (this.selectedPersonIndex !== null) {
            const person = this.people[this.selectedPersonIndex]
            person.firstName = firstName
            person.lastName = lastName
            person.age = age
        }
    }
}

class App {
    private state = new AppState()

    private namesList = document.getElementById(
        'names-list'
    ) as HTMLUListElement
    private namesTableBody = document.getElementById(
        'names-table-body'
    ) as HTMLTableSectionElement
    private detailsForm = document.getElementById(
        'details-form'
    ) as HTMLFormElement
    private firstNameInput = document.getElementById(
        'firstName'
    ) as HTMLInputElement
    private lastNameInput = document.getElementById(
        'lastName'
    ) as HTMLInputElement
    private ageInput = document.getElementById('age') as HTMLInputElement

    constructor() {
        this.detailsForm.addEventListener(
            'input',
            this.handleFormInput.bind(this)
        )
        this.render()
    }

    private handleFormInput(): void {
        this.state.updateSelectedPerson(
            this.firstNameInput.value,
            this.lastNameInput.value,
            parseInt(this.ageInput.value, 10)
        )
        this.render()
    }

    private handleSelectItem(index: number): void {
        this.state.setSelectedPerson(index)
        this.updateDetailsView()
        this.render()
    }

    private updateDetailsView(): void {
        const selectedPerson = this.state.getSelectedPerson()
        if (selectedPerson) {
            this.firstNameInput.value = selectedPerson.firstName
            this.lastNameInput.value = selectedPerson.lastName
            this.ageInput.value = selectedPerson.age.toString()
        } else {
            this.firstNameInput.value = ''
            this.lastNameInput.value = ''
            this.ageInput.value = ''
        }
    }

    private renderList(): void {
        this.namesList.innerHTML = ''
        this.state.getPeople().forEach((person, index) => {
            const listItem = document.createElement('li')
            listItem.textContent = `${person.fullName}, ${person.age}`
            listItem.addEventListener('click', () =>
                this.handleSelectItem(index)
            )
            if (index === this.state.getSelectedPersonIndex()) {
                listItem.classList.add('selected')
            }
            this.namesList.appendChild(listItem)
        })
    }

    private renderTable(): void {
        this.namesTableBody.innerHTML = ''
        this.state.getPeople().forEach((person, index) => {
            const row = document.createElement('tr')
            row.innerHTML = `
                <td>${person.firstName}</td>
                <td>${person.lastName}</td>
                <td>${person.age}</td>
            `
            row.addEventListener('click', () => this.handleSelectItem(index))
            if (index === this.state.getSelectedPersonIndex()) {
                row.classList.add('selected')
            }
            this.namesTableBody.appendChild(row)
        })
    }

    public render(): void {
        this.renderList()
        this.renderTable()
    }
}

new App()
