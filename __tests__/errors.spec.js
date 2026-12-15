// ============================================================================================= //
//                                            ERRORS                                             //
// ============================================================================================= //

import { compileString } from 'sass';

const compile = (scss) => compileString(scss, {
    loadPaths: [
        process.cwd(),
        'node_modules'
    ]
});

const message = 'Choose a positive number in `px` or without unit instead.';

describe('errors', () => {
    describe('$baseline', () => {
        it('Should throw on a unit other than px.', () => {
            expect(() => compile('@use "index" as rem with ($baseline: 1rem);\n.test { font-size: rem.convert(16px); }'))
                .toThrow(message);
        });

        it('Should throw on a zero baseline.', () => {
            expect(() => compile('@use "index" as rem with ($baseline: 0);\n.test { font-size: rem.convert(16px); }'))
                .toThrow(message);
        });
    });

    describe('config()', () => {
        it('Should throw on a unit other than px.', () => {
            expect(() => compile('@use "index" as rem;\n@include rem.config(2em);\n.test { font-size: rem.convert(16px); }'))
                .toThrow(message);
        });
    });
});
