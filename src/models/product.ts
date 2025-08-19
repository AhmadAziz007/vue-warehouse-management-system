export class Product {
    constructor(
        public id: number,
        public status: string,
        public barcode: string,
        public title: string,
        public stock: number,
        public location: string,
        public price: number,
        public sell_price: number
    ) {}
}
