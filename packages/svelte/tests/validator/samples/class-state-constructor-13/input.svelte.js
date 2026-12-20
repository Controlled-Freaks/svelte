export class Counter {
	#count;
	count;

	constructor() {
		this.#count = $state(0);
		this.count = $state(0);
	}
}
