// SPDX-License-Identifier: MIT
pragma solidity >=0.8.2 <0.9.0;

contract MediaStore {

    struct Media {
        uint id;
        address creator;
        string cid;
        string name;
        uint timestamp;
        bool IsDelete;
    }

    Media[] pics;

    function new_pic(
        string memory cid,
        string memory name
    ) external {
        pics.push(
            Media(
                pics.length,
                msg.sender,
                cid,
                name,
                block.timestamp,
                false
            )
        );
    }

    function get_pics()
        external
        view
        returns(Media[] memory)
    {
        return pics;
    }

    function delete_pic(uint id) external {
        require(id < pics.length, "Not found");

        require(
            pics[id].creator == msg.sender,
            "Not creator"
        );

        pics[id].IsDelete = true;
    }
}